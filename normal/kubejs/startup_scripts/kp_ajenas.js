// Armaduras de otros mods: por debajo de los sets de clase (botín de jefe ≈ E3 media; fabricables ≈ E2).
(function () {
  // id: [protección, dureza] por pieza
  var JEFE = { helmet: [2, 1], chestplate: [6, 1], leggings: [4, 1], boots: [2, 1] }
  var MESA = { helmet: [2, 0], chestplate: [5, 0], leggings: [3, 0], boots: [2, 0] }
  var piezas = {}
  var set = (base, tabla, solo) => (solo || Object.keys(tabla)).forEach(p => { piezas[base + '_' + p] = tabla[p] })
  set('mebahelcreaturesdraugr:armor/ebony/ebony', JEFE)
  set('soulsweapons:forlorn', JEFE)
  set('soulsweapons:soul_ingot', JEFE)
  set('deeperdarker:warden', JEFE)
  set('aquamirae:terrible', MESA)
  set('deeperdarker:resonarium', MESA)
  set('aquamirae:three_bolt', JEFE, ['leggings', 'boots'])
  set('aquamirae:abyssal', JEFE, ['leggings', 'boots'])
  piezas['soulsweapons:chaos_helmet'] = [2, 1]
  piezas['soulsweapons:withered_chest'] = [6, 1]
  piezas['soulsweapons:enhanced_withered_chest'] = [6, 1]
  piezas['tide:dragonfin_boots'] = [2, 1]
  // Cobre: más débil que la armadura rota de clase (rota = 5 de armadura, 66-96 de durabilidad).
  var COBRE = { helmet: 55, chestplate: 80, leggings: 75, boots: 65 }
  Object.keys(COBRE).forEach(p => { piezas['mythicmetals:copper_' + p] = [1, 0] })
  // Myths of the Sea: hueso de Bake Kujira (13 de armadura) por debajo del escalón 1 de clase (tela 7).
  set('myths_of_the_sea:bake_kujira', { helmet: [1, 0], chestplate: [2, 0], leggings: [2, 0], boots: [1, 0] })
  piezas['myths_of_the_sea:abaia_tail_boots'] = [1, 0]
  // Hybrid Aquatic: buceo por debajo del escalón 1 de clase; el reforzado (pide plantilla) ≈ fabricables.
  var BUCEO = { helmet: [1, 0], suit: [2, 0], leggings: [2, 0], boots: [1, 0] }
  set('hybrid_aquatic:diving', BUCEO)
  set('hybrid_aquatic:glowing_diving', BUCEO)
  set('hybrid_aquatic:reinforced_diving', { helmet: MESA.helmet, suit: MESA.chestplate, leggings: MESA.leggings, boots: MESA.boots })
  piezas['hybrid_aquatic:nautilus_helmet'] = [1, 0]
  piezas['hybrid_aquatic:nautilus_pauldrons'] = [2, 0]
  piezas['hybrid_aquatic:turtle_chestplate'] = [2, 0]
  ItemEvents.modification(event => {
    Object.keys(COBRE).forEach(p => event.modify('mythicmetals:copper_' + p, item => { item.maxDamage = COBRE[p] }))
    Object.keys(piezas).forEach(id => event.modify(id, item => {
      item.armorProtection = piezas[id][0]
      item.armorToughness = piezas[id][1]
    }))
  })
})()
