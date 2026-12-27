// Jefes: vida por etapa (además del escalado por jugadores de rpgdifficulty) e invocaciones bloqueadas hasta que el mundo llegue a su etapa.
// Vida base por jefe (antes del escalado por jugadores cercanos de rpgdifficulty, que la multiplica ~1.3 con uno): sube con la etapa y el jefe hito (el más fuerte) cierra cada una.
var JEFES_VIDA = {
  'mutantmonsters:mutant_zombie': 2200, 'mutantmonsters:mutant_skeleton': 1900, 'aquamirae:maze_mother': 3700, 'mutantmonsters:mutant_enderman': 6500,
  'soulsweapons:night_shade': 1700, 'soulsweapons:draugr_boss': 2850,
  'minecraft:elder_guardian': 3250, 'bosses_of_mass_destruction:void_blossom': 4100, 'mebahelcreaturesdraugr:draugr_overlord': 3700, 'soulsweapons:returning_knight': 5350,
  'bosses_of_mass_destruction:lich': 4100, 'aquamirae:captain_cornelia': 4100, 'graveyard:lich': 4400, 'soulsweapons:moonknight': 4950, 'minecraft:warden': 5800,
  'bosses_of_mass_destruction:gauntlet': 6000, 'soulsweapons:chaos_monarch': 6500, 'mebahelcreaturesdraugr:skeletal_dragon': 6300, 'soulsweapons:accursed_lord_boss': 7350, 'minecraft:wither': 7900,
  'bosses_of_mass_destruction:obsidilith': 8700, 'soulsweapons:day_stalker': 9850, 'soulsweapons:night_prowler': 9850, 'minecraft:ender_dragon': 12300
}

// Etapa mínima del mundo para poder invocar con cada objeto. La etapa sube al derrotar al jefe hito de la etapa anterior (el más fuerte de cada etapa).
var INVOCACION_ETAPA = {
  'soulsweapons:lost_soul': 2,
  'soulsweapons:essence_of_eventide': 3,
  'soulsweapons:demon_chunk': 4,
  'minecraft:wither_skeleton_skull': 4,
  'soulsweapons:chaos_orb': 5
}
var HITOS = [
  'soulsweapons:draugr_boss', 'soulsweapons:returning_knight', 'minecraft:warden', 'minecraft:wither', 'minecraft:ender_dragon'
]

function etapaActual(server) {
  var e = 1
  for (var i = 0; i < HITOS.length; i++) {
    if (!server.persistentData.getBoolean('kp_hito_' + i)) break
    e = i + 2
  }
  return e
}
global.kpEtapa = etapaActual

// La del mundo manda en daño e invocaciones; la del jugador (sus hojas recogidas) en lo que muestra su diario.
function etapaJugador(p) {
  var e = 1
  for (var i = 0; i < HITOS.length; i++) {
    if (!p.persistentData.getBoolean('kp_hoja_' + i)) break
    e = i + 2
  }
  return e
}
global.kpEtapaJugador = etapaJugador

function uuidNbt(p) {
  var h = String(p.uuid).split('-').join('')
  return '[I;' + [0, 8, 16, 24].map(k => parseInt(h.substring(k, k + 8), 16) | 0).join(',') + ']'
}

ServerEvents.commandRegistry(event => {
  var C = event.commands
  event.register(C.literal('kpetapa').executes(ctx => {
    ctx.source.sendSuccess(Text.gold('El mundo está en la etapa ' + etapaActual(ctx.source.server) + ' de 6.'), false)
    return 1
  }))
  event.register(C.literal('kpetapaponer').requires(s => s.hasPermission(2))
    .then(C.argument('etapa', event.arguments.INTEGER.create(event)).executes(ctx => {
      var n = event.arguments.INTEGER.getResult(ctx, 'etapa')
      for (var i = 0; i < HITOS.length; i++) {
        ctx.source.server.persistentData.putBoolean('kp_hito_' + i, i < n - 1)
        ctx.source.server.players.forEach(p => p.persistentData.putBoolean('kp_hoja_' + i, i < n - 1))
      }
      ctx.source.sendSuccess(Text.gold('Etapa del mundo: ' + etapaActual(ctx.source.server)), true)
      return 1
    })))
})

// Cada jugador que estuvo en la pelea y no tenga la hoja recibe la suya, que solo él puede recoger.
EntityEvents.death(event => {
  var e = event.entity
  var i = HITOS.indexOf(String(e.type))
  if (i < 0) return
  var server = event.server
  var faltan = []
  event.level.players.forEach(p => {
    var d = (p.x - e.x) * (p.x - e.x) + (p.z - e.z) * (p.z - e.z)
    if (!p.isSpectator() && d < 96 * 96 && !p.persistentData.getBoolean('kp_hoja_' + i)) faltan.push(p)
  })
  faltan.forEach((p, n) => {
    var x = e.x + (n % 3 - 1), y = e.y + 1, z = e.z + Math.floor(n / 3)
    // El dragon muere en lo alto y sobre el vacio no se puede recoger: la hoja cae junto a su dueño.
    if (String(e.type) == 'minecraft:ender_dragon' || y < -60) { x = p.x; y = p.y + 1; z = p.z }
    server.runCommandSilent('execute in ' + String(event.level.dimension) + ' run summon minecraft:item ' + x + ' ' + y + ' ' + z +
      ' {Item:{id:"kubejs:hoja_diario",Count:1b,tag:{kp_hito:' + i + '}},Owner:' + uuidNbt(p) + ',Age:-32768,PickupDelay:20,Invulnerable:1b,Glowing:1b,NoGravity:1b,Motion:[0.0,0.0,0.0]}')
    p.tell(Text.gold('Algo cayó del jefe: una hoja del diario del cazador. Es la tuya.'))
  })
})

ItemEvents.pickedUp('kubejs:hoja_diario', event => {
  var server = event.server
  var p = event.player
  var i = event.item.nbt ? event.item.nbt.getInt('kp_hito') : 0
  var quien = p.username
  var antes = etapaActual(server)
  p.persistentData.putBoolean('kp_hoja_' + i, true)
  server.persistentData.putBoolean('kp_hito_' + i, true)
  var ahora = etapaActual(server)
  server.scheduleInTicks(1, () => server.runCommandSilent('clear ' + quien + ' kubejs:hoja_diario'))
  p.sendData('kp_hoja', {})
  server.runCommandSilent('execute at ' + quien + ' run playsound minecraft:item.totem.use master ' + quien)
  if (ahora <= antes) return
  if (ahora > HITOS.length && global.kpFinal) global.kpFinal(server)
  server.runCommandSilent('title @a title {"text":"El mundo cambia","color":"dark_red","bold":true}')
  server.runCommandSilent('title @a subtitle {"text":"' + (ahora > HITOS.length ? 'Camino completado' : 'Etapa ' + ahora + ': los monstruos son más fuertes') + '","color":"gold"}')
})

// Cuántos hay conectados decide vida y daño de los jefes (confirmado 2026-12-26): ir solo con gente en el server es más difícil.
var VIDA_POR_JUGADOR = 0.15, VIDA_TOPE = 3
var DANO_POR_JUGADOR = 0.02, DANO_TOPE = 1.2
function porJugadores(e, paso, tope) {
  return Math.min(tope, 1 + paso * Math.max(0, e.getServer().players.size() - 1))
}
global.kpDanoJefe = victima => porJugadores(victima, DANO_POR_JUGADOR, DANO_TOPE)

// Se reajusta al golpearlo, por si entraron o salieron jugadores; conserva la proporción de vida que le queda.
function ajustarVida(e) {
  var mult = porJugadores(e, VIDA_POR_JUGADOR, VIDA_TOPE)
  var antes = e.persistentData.getDouble('kp_mult') || 1
  if (Math.abs(mult - antes) < 0.001) return
  var parte = e.health / e.maxHealth
  e.persistentData.putDouble('kp_mult', mult)
  e.setMaxHealth(e.maxHealth * mult / antes)
  e.setHealth(e.maxHealth * parte)
}

// Los minijefes de la primera etapa piden ayuda al ir perdiendo (a 2/3 y a 1/3 de vida) y todos los jefes pegan x0,95 (pedido 2026-12-26: bajar el daño solo un pelín).
var REFUERZOS = { 'mutantmonsters:mutant_zombie': 'minecraft:zombie', 'mutantmonsters:mutant_skeleton': 'minecraft:skeleton' }
global.kpDanoExtra = { 'mutantmonsters:mutant_zombie': 0.95, 'mutantmonsters:mutant_skeleton': 0.75, 'soulsweapons:draugr_boss': 0.95, 'soulsweapons:night_shade': 0.95, 'aquamirae:maze_mother': 0.95, 'minecraft:elder_guardian': 0.95, 'bosses_of_mass_destruction:void_blossom': 0.95, 'mebahelcreaturesdraugr:draugr_overlord': 0.95, 'soulsweapons:returning_knight': 0.95, 'bosses_of_mass_destruction:lich': 0.95, 'aquamirae:captain_cornelia': 0.95, 'graveyard:lich': 0.95, 'soulsweapons:moonknight': 0.95, 'minecraft:warden': 0.95, 'bosses_of_mass_destruction:gauntlet': 0.95, 'soulsweapons:chaos_monarch': 0.95, 'mebahelcreaturesdraugr:skeletal_dragon': 0.95, 'soulsweapons:accursed_lord_boss': 0.95, 'mutantmonsters:mutant_enderman': 0.95, 'minecraft:wither': 0.95, 'bosses_of_mass_destruction:obsidilith': 0.95, 'soulsweapons:day_stalker': 0.95, 'soulsweapons:night_prowler': 0.95, 'minecraft:ender_dragon': 0.95 }

function refuerzos(e, server) {
  var tipo = REFUERZOS[String(e.type)]
  if (!tipo) return
  var parte = e.health / e.maxHealth
  var fase = parte < 0.34 ? 2 : parte < 0.67 ? 1 : 0
  if (fase <= e.persistentData.getInt('kp_fase')) return
  e.persistentData.putInt('kp_fase', fase)
  var cuantos = Math.min(6, 2 + server.players.size())
  var casco = tipo == 'minecraft:zombie' ? 'iron_helmet' : 'leather_helmet'
  for (var i = 0; i < cuantos; i++) {
    var a = i * 6.283 / cuantos
    server.runCommandSilent('execute in ' + String(e.level.dimension) + ' positioned ' + (e.x + 3 * Math.cos(a)) + ' ' + (e.y + 0.5) + ' ' + (e.z + 3 * Math.sin(a)) +
      ' run summon ' + tipo + ' ~ ~ ~ {ArmorItems:[{},{},{},{id:"minecraft:' + casco + '",Count:1b}]' +
      (tipo == 'minecraft:skeleton' ? ',HandItems:[{id:"minecraft:bow",Count:1b},{}]' : '') + '}')
  }
  server.runCommandSilent('execute in ' + String(e.level.dimension) + ' positioned ' + e.x + ' ' + e.y + ' ' + e.z + ' run playsound minecraft:entity.zombie_villager.converted hostile @a[distance=..48] ~ ~ ~ 2 0.6')
}

// Algunos mods ponen su propia vida después de aparecer el jefe: se vuelve a poner la nuestra.
function asegurarVida(e) {
  var esperada = JEFES_VIDA[String(e.type)] * (e.persistentData.getDouble('kp_mult') || 1)
  if (e.maxHealth >= esperada - 1) return
  var parte = e.health / e.maxHealth
  e.setMaxHealth(esperada)
  e.setHealth(esperada * parte)
}

EntityEvents.hurt(event => {
  if (!JEFES_VIDA[String(event.entity.type)]) return
  asegurarVida(event.entity)
  ajustarVida(event.entity)
  // El aviso de daño llega antes de restar la vida: se mira en el tick siguiente.
  var jefe = event.entity, server = event.server
  server.scheduleInTicks(1, () => { if (jefe.alive) refuerzos(jefe, server) })
})

EntityEvents.spawned(event => {
  var e = event.entity
  var base = JEFES_VIDA[String(e.type)]
  if (!base || e.persistentData.getBoolean('kp_vida')) return
  e.persistentData.putBoolean('kp_vida', true)
  var vida = base
  e.setMaxHealth(vida)
  e.setHealth(vida)
  ajustarVida(e)
  event.server.scheduleInTicks(10, () => { if (e.alive) asegurarVida(e) })
})

function invocacionBloqueada(event) {
  var p = event.player
  if (!p || p.isCreative()) return false
  var etapa = INVOCACION_ETAPA[String(event.item.id)]
  if (!etapa) return false
  var hoy = etapaActual(event.server)
  if (hoy >= etapa) return false
  p.setStatusMessage(Text.red('Este jefe aún no despierta: derrotad al jefe más fuerte de la etapa anterior (el mundo está en la etapa ' + hoy + ').'))
  return true
}

ItemEvents.rightClicked(event => { if (invocacionBloqueada(event)) event.cancel() })
BlockEvents.rightClicked(event => { if (invocacionBloqueada(event)) event.cancel() })
