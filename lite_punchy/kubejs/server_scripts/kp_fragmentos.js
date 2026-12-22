// Fragmentos de coraza (pedido 2026-12-22): material del escalón 1 de armadura de clase, sin necesidad de matar un jefe.
// Lo sueltan los mobs duros que no son jefes, con probabilidad baja pero de 2 en 2. Solo si los mata un jugador.
var KPF_PROB = {}
;['soulsweapons:frost_giant', 'soulsweapons:withered_demon', 'mebahelcreaturesdraugr:storm_atronach',
  'illagerinvasion:inquisitor', 'graveyard:nightmare'].forEach(id => KPF_PROB[id] = 0.25)
;['mebahelcreaturesdraugr:infernal_draugr', 'takesapillage:legioner', 'mebahelcreaturesdraugr:draugr_scourge',
  'mebahelcreaturesdraugr:draugr_wight', 'enderzoology:fallen_knight', 'graveyard:wraith',
  'soulsweapons:big_chungus'].forEach(id => KPF_PROB[id] = 0.12)
;['mebahelcreaturesdraugr:draugr', 'mebahelcreaturesdraugr:skeleton_warrior', 'graveyard:revenant'].forEach(id => KPF_PROB[id] = 0.05)

EntityEvents.death(event => {
  var en = event.entity
  var prob = KPF_PROB[String(en.type)]
  if (!prob) return
  if (!event.source.player) return
  if (Math.random() >= prob) return
  en.block.popItem(Item.of('kubejs:fragmento_coraza', 2))
})

ServerEvents.recipes(event => {
  // Los emblemas que ya tenía la gente siguen sirviendo.
  event.shapeless('2x kubejs:fragmento_coraza', ['kubejs:emblema_aprendiz']).id('kp:fragmento_desde_emblema')
})
