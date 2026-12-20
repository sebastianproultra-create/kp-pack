// Santuario de hadas: una cueva oculta bajo tierra con once hadas dormidas. Al elegir clase, cada jugador
// recibe una brújula que lo lleva hasta encima; luego cava. Cada hada se reclama una sola vez y queda unida a su dueño.
// El mod kp_hada (cliente) las dibuja; kp_hada_cliente.js le pasa lo que manda este script.
;(function () {
var RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
var Registros = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
var BlockPos = Java.loadClass('net.minecraft.core.BlockPos')
var Altura = Java.loadClass('net.minecraft.world.level.levelgen.Heightmap$Types')

// Mismo orden que SKINS en el mod.
var HADAS = [
  ['Dorada', '#ffd35a'], ['Mago', '#b06ee8'], ['Nyan', '#ff8ad8'], ['Alune', '#9fd8ff'], ['Murciélago', '#a08070'], ['Rosa', '#ff9ccf'],
  ['Celeste', '#7fd0ff'], ['Esmeralda', '#6fe08a'], ['Violeta', '#b48cff'], ['Rubí', '#ff6a6a'], ['Plata', '#e8ecf4']
]
var RADIO = 7

var estados = {}
function estado(id) {
  if (!estados[id]) estados[id] = Registros.BLOCK.get(new RL(id)).defaultBlockState()
  return estados[id]
}
function pedestal(k) {
  var a = k * 2 * 3.14159265 / HADAS.length
  return [Math.round(RADIO * Math.sin(a)), Math.round(RADIO * Math.cos(a))]
}
function cercaPedestal(x, z) {
  for (var k = 0; k < HADAS.length; k++) {
    var pp = pedestal(k)
    if (Math.abs(pp[0] - x) <= 1 && Math.abs(pp[1] - z) <= 1) return true
  }
  return false
}
function centro(server) {
  var d = server.persistentData
  return d.contains('kp_hx') ? [d.getInt('kp_hx'), d.getInt('kp_hy'), d.getInt('kp_hz')] : null
}
function dueno(server, k) {
  var c = server.persistentData.getCompound('kp_hadas_dueno')
  return c.contains('' + k) ? String(c.getString('' + k)) : ''
}

function construir(server, X, Y, Z) {
  var l = server.overworld()
  var pos = (x, y, z) => new BlockPos(X + x, Y + y, Z + z)
  var set = (x, y, z, id) => l.setBlock(pos(x, y, z), estado(id), 2)
  var put = (x, y, z, b) => server.runCommandSilent('execute in minecraft:overworld run setblock ' + (X + x) + ' ' + (Y + y) + ' ' + (Z + z) + ' ' + b)
  var forma = (x, y, z) => (x / 11.5) * (x / 11.5) + (y > 0 ? (y / 6.5) * (y / 6.5) : (y / 1.5) * (y / 1.5)) + (z / 11.5) * (z / 11.5)
  // Cáscara sólida (sella agua, lava y cuevas vecinas) y hueco dentro.
  for (var x = -14; x <= 14; x++) for (var y = -3; y <= 9; y++) for (var z = -14; z <= 14; z++) {
    var f = forma(x, y, z)
    if (f <= 1) set(x, y, z, y <= -1 ? 'minecraft:moss_block' : 'minecraft:air')
    else if (f <= 1.55) {
      var r = Math.random()
      set(x, y, z, y <= -1 ? 'minecraft:moss_block' : r < 0.12 ? 'minecraft:amethyst_block' : r < 0.2 ? 'minecraft:calcite' : r < 0.5 ? 'minecraft:deepslate' : 'minecraft:tuff')
    }
  }
  // Luz suave del techo, enredaderas con bayas, musgo y flores.
  for (var x = -10; x <= 10; x++) for (var z = -10; z <= 10; z++) {
    if (forma(x, 0, z) > 1) continue
    var techo = 6
    while (techo > 0 && forma(x, techo, z) > 1) techo--
    var r = Math.random()
    if (r < 0.05) set(x, techo + 1, z, 'minecraft:ochre_froglight')
    else if (r < 0.09) set(x, techo + 1, z, 'minecraft:pearlescent_froglight')
    // Nada colgando encima de los pedestales: taparía el clic.
    else if (r < 0.2 && (x * x + z * z) > 20 && !cercaPedestal(x, z)) {
      for (var k = 0; k < 2 + Math.floor(Math.random() * 3); k++) put(x, techo - k, z, 'minecraft:cave_vines_plant[berries=true]')
    }
    var suelo = Math.random()
    if (x * x + z * z > 12 && (x * x + z * z) < 110) {
      if (suelo < 0.25) set(x, 0, z, 'minecraft:moss_carpet')
      else if (suelo < 0.3) set(x, 0, z, uno(['minecraft:azure_bluet', 'minecraft:lily_of_the_valley', 'minecraft:oxeye_daisy', 'minecraft:allium']))
      else if (suelo < 0.32) set(x, 0, z, 'minecraft:flowering_azalea')
    }
  }
  set(0, 6, 0, 'minecraft:spore_blossom')
  set(0, 0, 0, 'minecraft:flowering_azalea')
  // Pedestales: bloque de amatista con un cristal encima; el hada flota sobre él.
  for (var k = 0; k < HADAS.length; k++) {
    var p = pedestal(k)
    set(p[0], -1, p[1], 'minecraft:polished_deepslate')
    set(p[0], 0, p[1], 'minecraft:amethyst_block')
    set(p[0], 1, p[1], dueno(server, k) ? 'minecraft:air' : 'minecraft:amethyst_cluster')
  }
}
function uno(l) { return l[Math.floor(Math.random() * l.length)] }

// Elige un sitio en tierra firme a 350-600 bloques del santuario de clases y a ~30 bloques bajo la superficie.
function elegir(server, desdeX, desdeZ) {
  var l = server.overworld()
  for (var i = 0; i < 12; i++) {
    var a = Math.random() * 2 * 3.14159265, r = 350 + Math.random() * 250
    var x = Math.round(desdeX + Math.sin(a) * r), z = Math.round(desdeZ + Math.cos(a) * r)
    // Sin cargar el chunk, getHeight devuelve el fondo del mundo.
    l.getChunk(x >> 4, z >> 4)
    var arriba = l.getHeight(Altura.MOTION_BLOCKING, x, z), fondo = l.getHeight(Altura.OCEAN_FLOOR, x, z)
    if (arriba - fondo > 1 && i < 11) continue
    var y = Math.max(-40, Math.min(40, fondo - 30))
    var d = server.persistentData
    d.putInt('kp_hx', x); d.putInt('kp_hy', y); d.putInt('kp_hz', z)
    construir(server, x, y, z)
    return
  }
}

function mapa(server) {
  var partes = []
  server.players.forEach(p => {
    var h = p.persistentData.getInt('kp_hada')
    if (h > 0) partes.push(String(p.uuid) + '=' + (h - 1))
  })
  return partes.join(';')
}
function dormidas(server) {
  var c = centro(server)
  if (!c) return ''
  var partes = []
  for (var k = 0; k < HADAS.length; k++) {
    if (dueno(server, k)) continue
    var p = pedestal(k)
    partes.push((c[0] + p[0] + 0.5) + ',' + (c[1] + 2.4) + ',' + (c[2] + p[1] + 0.5) + ',' + k)
  }
  return partes.join(';')
}
function enviar(server, a) {
  var m = mapa(server), s = dormidas(server)
  ;(a ? [a] : server.players).forEach(p => { p.sendData('kp_hada_skins', { d: m }); p.sendData('kp_hada_santuario', { d: s }) })
}

global.kpHadaBrujula = p => {
  var server = p.getServer(), d = server.persistentData
  if (!centro(server)) {
    var bx = d.contains('kp_sx') ? d.getInt('kp_sx') : Math.floor(p.x), bz = d.contains('kp_sz') ? d.getInt('kp_sz') : Math.floor(p.z)
    elegir(server, bx, bz)
    enviar(server)
  }
  var c = centro(server)
  if (!c) return
  var nbt = '{LodestoneDimension:"minecraft:overworld",LodestoneTracked:0b,LodestonePos:{X:' + c[0] + ',Y:' + c[1] + ',Z:' + c[2] + '},'
    + 'display:{Name:\'{"text":"Brújula de las hadas","color":"light_purple","italic":false}\','
    + 'Lore:[\'{"text":"Te guía hasta encima de las hadas dormidas.","color":"gray","italic":false}\','
    + '\'{"text":"Cuando la aguja gire sin rumbo, cava hacia abajo.","color":"gray","italic":false}\']}}'
  server.runCommandSilent('give ' + p.username + ' minecraft:compass' + nbt)
  server.runCommandSilent('tellraw ' + p.username + ' {"text":"Algo brilla bajo tierra, lejos de aquí. Sigue la brújula de las hadas: allí te espera una compañera.","color":"#e8b8ff","italic":true}')
}

function reclamar(p, k) {
  var server = p.getServer(), nombre = p.username, pd = p.persistentData, h = HADAS[k]
  if (pd.getInt('kp_hada') > 0) { p.tell(Text.gray('Ya tienes tu hada: ' + HADAS[pd.getInt('kp_hada') - 1][0] + '.')); return }
  var de = dueno(server, k)
  if (de) { p.tell(Text.gray('Esta hadita ya se fue con ' + de + '.')); return }
  pd.putInt('kp_hada', k + 1)
  var c = server.persistentData.getCompound('kp_hadas_dueno')
  c.putString('' + k, nombre)
  server.persistentData.put('kp_hadas_dueno', c)
  var cc = centro(server), pp = pedestal(k)
  var x = cc[0] + pp[0], y = cc[1], z = cc[2] + pp[1]
  server.runCommandSilent('execute in minecraft:overworld run setblock ' + x + ' ' + (y + 1) + ' ' + z + ' minecraft:air')
  server.runCommandSilent('execute in minecraft:overworld run particle minecraft:end_rod ' + (x + 0.5) + ' ' + (y + 2.4) + ' ' + (z + 0.5) + ' 0.4 0.6 0.4 0.05 60 force')
  server.runCommandSilent('execute at ' + nombre + ' run playsound minecraft:block.amethyst_block.resonate master ' + nombre + ' ~ ~ ~ 1 1.4')
  server.runCommandSilent('execute at ' + nombre + ' run playsound minecraft:entity.allay.item_given master ' + nombre + ' ~ ~ ~ 1 1')
  server.runCommandSilent('title ' + nombre + ' subtitle {"text":"Ya no se separará de ti","color":"gray"}')
  server.runCommandSilent('title ' + nombre + ' title {"text":"' + h[0] + '","color":"' + h[1] + '","bold":true}')
  server.runCommandSilent('tellraw ' + nombre + ' {"text":"Clic derecho sobre ella: lo que le falta a tu equipo. Shift + clic derecho con la mano vacía (o /hada guia): su guía de armadura y armas. /hada la esconde o la llama.","color":"gray"}')
  server.runCommandSilent('tellraw @a[name=!' + nombre + '] {"text":"' + nombre + ' despertó al hada ' + h[0] + '.","color":"' + h[1] + '"}')
  enviar(server)
}

function clic(e) {
  if (String(e.hand) != 'MAIN_HAND') return
  var c = centro(e.server)
  if (!c) return
  var b = e.block, rx = b.x - c[0], ry = b.y - c[1], rz = b.z - c[2]
  if (ry != 0 && ry != 1) return
  for (var k = 0; k < HADAS.length; k++) {
    var p = pedestal(k)
    if (p[0] == rx && p[1] == rz) { reclamar(e.player, k); e.cancel(); return }
  }
}
BlockEvents.rightClicked('minecraft:amethyst_block', clic)
BlockEvents.rightClicked('minecraft:amethyst_cluster', clic)

PlayerEvents.loggedIn(e => enviar(e.server))
PlayerEvents.tick(e => {
  var p = e.player, server = p.getServer(), t = server.getTickCount()
  // Repite cada minuto por si el servidor recargó scripts.
  if (t % 1200 == 7) enviar(server, p)
  // Clase y etapa del jugador para la guía del hada (shift + clic derecho).
  if (t % 100 == 9) p.sendData('kp_hada_guia', { c: (global.kpClaseDe && global.kpClaseDe(p)) || '', e: global.kpEtapaJugador ? global.kpEtapaJugador(p) : 1 })
  if (t % 10 != 5) return
  var c = centro(server)
  if (!c || Math.abs(p.y - c[1]) > 8) return
  for (var k = 0; k < HADAS.length; k++) {
    var pp = pedestal(k), dx = p.x - (c[0] + pp[0] + 0.5), dz = p.z - (c[2] + pp[1] + 0.5)
    if (dx * dx + dz * dz < 5) {
      var de = dueno(server, k)
      server.runCommandSilent('title ' + p.username + ' actionbar {"text":"' + HADAS[k][0] + (de ? ' · con ' + de : ' · clic derecho para despertarla') + '","color":"' + HADAS[k][1] + '"}')
    }
  }
})

ServerEvents.commandRegistry(event => {
  var C = event.commands, A = event.arguments
  event.register(C.literal('kphadas').requires(s => s.hasPermission(2))
    .then(C.literal('brujula').executes(ctx => {
      try { global.kpHadaBrujula(ctx.source.player) } catch (err) { ctx.source.player.tell('kphadas: ' + err); console.error(err) }
      return 1
    }))
    .then(C.literal('mover').executes(ctx => {
      var server = ctx.source.server, d = server.persistentData, p = ctx.source.player
      d.remove('kp_hx'); d.remove('kp_hy'); d.remove('kp_hz'); d.remove('kp_hadas_dueno')
      try { elegir(server, d.contains('kp_sx') ? d.getInt('kp_sx') : Math.floor(p.x), d.contains('kp_sz') ? d.getInt('kp_sz') : Math.floor(p.z)) } catch (err) { p.tell('kphadas: ' + err) }
      enviar(server)
      var c = centro(server)
      p.tell(c ? 'Santuario de hadas movido a: ' + c.join(' ') : 'No se pudo.')
      return 1
    }))
    .then(C.literal('limpiar').executes(ctx => {
      // Quita enredaderas que cuelguen sobre los pedestales (santuarios hechos antes del arreglo).
      var server = ctx.source.server, c = centro(server)
      if (!c) return 0
      for (var k = 0; k < HADAS.length; k++) {
        var pp = pedestal(k), x = c[0] + pp[0], z = c[2] + pp[1]
        ;['cave_vines_plant', 'cave_vines'].forEach(b => server.runCommandSilent('fill ' + (x - 1) + ' ' + (c[1] + 2) + ' ' + (z - 1) + ' ' + (x + 1) + ' ' + (c[1] + 8) + ' ' + (z + 1) + ' air replace minecraft:' + b))
      }
      ctx.source.player.tell('Enredaderas fuera de los pedestales.')
      return 1
    }))
    .then(C.literal('lugar').executes(ctx => {
      var c = centro(ctx.source.server)
      ctx.source.player.tell(c ? 'Santuario de hadas: ' + c.join(' ') : 'Aún no existe.')
      return 1
    }))
    .then(C.literal('soltar').then(C.argument('jugador', A.STRING.create(event)).executes(ctx => {
      var server = ctx.source.server, nombre = A.STRING.getResult(ctx, 'jugador'), c = server.persistentData.getCompound('kp_hadas_dueno')
      for (var k = 0; k < HADAS.length; k++) {
        if (dueno(server, k) != nombre) continue
        c.remove('' + k)
        var cc = centro(server), pp = pedestal(k)
        if (cc) server.runCommandSilent('execute in minecraft:overworld run setblock ' + (cc[0] + pp[0]) + ' ' + (cc[1] + 1) + ' ' + (cc[2] + pp[1]) + ' minecraft:amethyst_cluster')
      }
      server.persistentData.put('kp_hadas_dueno', c)
      var p = server.getPlayer(nombre)
      if (p) p.persistentData.putInt('kp_hada', 0)
      enviar(server)
      return 1
    }))))
})
})()
