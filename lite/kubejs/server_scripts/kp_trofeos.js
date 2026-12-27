// Botín compartido: cada jefe suelta TROFEOS_POR_JEFE trofeos al suelo para el grupo (lo agarra quien llegue primero y tenga la etapa).
// Sin límite diario: para equiparse todos hay que repetir jefes.
const RADIO = 64
const TROFEOS_POR_JEFE = 2
// Los mutantes de la etapa 1 dejan más (pedido 2026-12-26).
const TROFEOS_EXTRA = { 'mutantmonsters:mutant_zombie': 4, 'mutantmonsters:mutant_skeleton': 4 }
const CRISTALES = ['armory_rpgs:champion_upgrade_crystal', 'armory_rpgs:conqueror_upgrade_crystal', 'armory_rpgs:redeemer_upgrade_crystal',
  'armory_rpgs:vanquisher_upgrade_crystal', 'more_rpg_classes:warden_upgrade_crystal', 'more_rpg_classes:virtuoso_upgrade_crystal',
  'more_rpg_classes:ravager_upgrade_crystal', 'more_rpg_classes:ascetic_upgrade_crystal']
const OLVIDADOS = ['armory_rpgs:champion_forgotten_upgrade_crystal', 'armory_rpgs:conqueror_forgotten_upgrade_crystal',
  'armory_rpgs:redeemer_forgotten_upgrade_crystal', 'armory_rpgs:vanquisher_forgotten_upgrade_crystal']
const EMBLEMA = ['kubejs:fragmento_coraza'], ESENCIA = ['kubejs:esencia_mazmorra'], CORAZON = ['kubejs:corazon_helado']
const TROFEO_JEFE = {
  'mutantmonsters:mutant_zombie': EMBLEMA, 'mutantmonsters:mutant_skeleton': EMBLEMA,
  'aquamirae:maze_mother': ESENCIA, 'mutantmonsters:mutant_enderman': CRISTALES,
  'soulsweapons:night_shade': EMBLEMA, 'soulsweapons:draugr_boss': EMBLEMA,
  'minecraft:elder_guardian': ESENCIA, 'bosses_of_mass_destruction:void_blossom': ESENCIA, 'soulsweapons:returning_knight': ESENCIA,
  'bosses_of_mass_destruction:lich': CORAZON, 'aquamirae:captain_cornelia': CORAZON, 'soulsweapons:moonknight': CORAZON,
  'minecraft:warden': CORAZON,
  'bosses_of_mass_destruction:gauntlet': CRISTALES, 'soulsweapons:chaos_monarch': CRISTALES,
  'soulsweapons:accursed_lord_boss': CRISTALES, 'minecraft:wither': CRISTALES,
  'bosses_of_mass_destruction:obsidilith': OLVIDADOS, 'soulsweapons:day_stalker': OLVIDADOS,
  'soulsweapons:night_prowler': OLVIDADOS, 'minecraft:ender_dragon': OLVIDADOS,
  'mebahelcreaturesdraugr:draugr_overlord': ESENCIA, 'graveyard:lich': CORAZON, 'mebahelcreaturesdraugr:skeletal_dragon': CRISTALES,
}
function cerca(p, e) {
  return !p.isSpectator() && (p.x - e.x) * (p.x - e.x) + (p.y - e.y) * (p.y - e.y) + (p.z - e.z) * (p.z - e.z) <= RADIO * RADIO
}
function escalonDe(lista) {
  return lista === OLVIDADOS ? 5 : lista === CRISTALES ? 4 : lista === CORAZON ? 3 : lista === ESENCIA ? 2 : 1
}

EntityEvents.death(event => {
  var e = event.entity, lista = TROFEO_JEFE[String(e.type)]
  if (!lista) return
  var presentes = event.level.players.filter(p => cerca(p, e))
  if (!presentes.length) return
  var cuantos = TROFEOS_EXTRA[String(e.type)] || TROFEOS_POR_JEFE
  // Cada trofeo se sortea aparte (los cristales pueden salir distintos).
  var nombres = []
  for (var k = 0; k < cuantos; k++) {
    var item = lista[Math.floor(Math.random() * lista.length)]
    e.getServer().runCommandSilent('execute in ' + e.level.dimension + ' run summon minecraft:item ' + Math.floor(e.x) + ' ' + Math.floor(e.y + 1) + ' ' + Math.floor(e.z)
      + ' {Item:{id:"' + item + '",Count:1b},Tags:["kp_trofeo_' + escalonDe(lista) + '"],Glowing:1b,Invulnerable:1b,Age:-32768}')
    nombres.push(Item.of(item).item.getDescriptionId())
  }
  if (lista.length == 1) nombres = [nombres[0]]
  presentes.forEach(p => {
    var t = Text.of('El jefe dejó ' + cuantos + ' trofeos para el grupo: ').gold()
    nombres.forEach((n, i) => { t = t.append(Text.translate(n).yellow()); if (i < nombres.length - 1) t = t.append(Text.of(', ').gold()) })
    p.tell(t)
  })
})

// Solo lo recoge quien tenga las hojas del diario de esa etapa (las da el jefe hito a los que estuvieron en su pelea).
ItemEvents.canPickUp(event => {
  var p = event.player, ent = event.itemEntity
  if (!global.kpEtapaJugador || !ent) return
  var tags = ent.getTags(), escalon = 0
  for (var n = 2; n <= 5; n++) if (tags.contains('kp_trofeo_' + n)) escalon = n
  if (!escalon || global.kpEtapaJugador(p) >= escalon) return
  var ahora = Date.now()
  if (ahora - (p.persistentData.getLong('kp_aviso_trofeo') || 0) > 5000) {
    p.persistentData.putLong('kp_aviso_trofeo', ahora)
    p.setStatusMessage(Text.of('Aún no puedes aprovechar este trofeo: te faltan hojas del diario.').gray())
  }
  event.cancel()
})
