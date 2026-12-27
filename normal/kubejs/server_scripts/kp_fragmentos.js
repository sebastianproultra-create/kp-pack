// Fragmentos de coraza (pedido 2026-12-22): material del escalón 1 de armadura de clase, sin necesidad de matar un jefe.
// Los sueltan los enemigos que llevarían armadura (ampliado 2026-12-26). Solo si los mata un jugador.
// Los que invoca otro (surrendered, lackey, vex, minion) quedan fuera para que no se hagan granjas.
var KPF = {}
function kpfGrupo(prob, cuantos, ids) { ids.forEach(id => KPF[id] = [prob, cuantos]) }
kpfGrupo(1, 2, ['soulsweapons:frost_giant', 'soulsweapons:withered_demon', 'mebahelcreaturesdraugr:storm_atronach', 'illagerinvasion:inquisitor',
  'graveyard:nightmare', 'minecraft:ravager', 'minecraft:piglin_brute', 'rottencreatures:dead_beard', 'rottencreatures:immortal'])
kpfGrupo(0.6, 2, ['mebahelcreaturesdraugr:infernal_draugr', 'mebahelcreaturesdraugr:draugr_scourge', 'mebahelcreaturesdraugr:draugr_wight',
  'mebahelcreaturesdraugr:flame_atronach', 'takesapillage:legioner', 'enderzoology:fallen_knight', 'graveyard:wraith', 'graveyard:corrupted_vindicator',
  'soulsweapons:big_chungus', 'soulsweapons:evil_forlorn', 'aquamirae:tortured_soul', 'minecraft:evoker', 'minecraft:vindicator', 'minecraft:wither_skeleton',
  'illagerinvasion:basher', 'illagerinvasion:necromancer', 'illagerinvasion:sorcerer', 'illagerinvasion:firecaller'])
kpfGrupo(0.3, 2, ['mebahelcreaturesdraugr:draugr', 'mebahelcreaturesdraugr:draugr_archer', 'mebahelcreaturesdraugr:skeleton_warrior',
  'graveyard:revenant', 'graveyard:ghoul', 'graveyard:reaper', 'graveyard:acolyte', 'graveyard:corrupted_pillager', 'minecraft:pillager',
  'takesapillage:archer', 'takesapillage:skirmisher', 'illagerinvasion:marauder', 'illagerinvasion:provoker', 'illagerinvasion:archivist',
  'illagerinvasion:alchemist', 'aquamirae:pillagers_patrol', 'rottencreatures:undead_miner', 'rottencreatures:burned', 'rottencreatures:mummy',
  'mobs_of_mythology:kobold_warrior'])
kpfGrupo(0.2, 1, ['minecraft:zombie', 'minecraft:husk', 'minecraft:drowned', 'minecraft:zombie_villager', 'minecraft:skeleton', 'minecraft:stray',
  'minecraft:piglin', 'minecraft:zombified_piglin', 'enderzoology:infested_zombie', 'rottencreatures:frostbitten', 'rottencreatures:swampy',
  'rottencreatures:glacial_hunter', 'rottencreatures:zap', 'mobs_of_mythology:kobold'])

EntityEvents.death(event => {
  var en = event.entity
  var f = KPF[String(en.type)]
  if (!f || !event.source.player || Math.random() >= f[0]) return
  en.block.popItem(Item.of('kubejs:fragmento_coraza', f[1]))
})

ServerEvents.recipes(event => {
  // Los emblemas que ya tenía la gente siguen sirviendo.
  event.shapeless('2x kubejs:fragmento_coraza', ['kubejs:emblema_aprendiz']).id('kp:fragmento_desde_emblema')
})
