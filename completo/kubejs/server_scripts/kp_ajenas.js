// La línea de arquero de archers_expansion duplicaba (por fuera de los escalones) la del pack.
ServerEvents.recipes(event => {
  event.remove({ output: /^archers_expansion:.*_(head|chest|legs|feet)$/ })
})

// El pantalón del Warden fija sus atributos al cargar el mod (no le llega el tope de startup): se fabrica ya con los del tope.
ServerEvents.recipes(event => {
  event.remove({ id: 'deeperdarker:warden_leggings_smithing' })
  var m = (a, v, u) => '{AttributeName:"' + a + '",Name:"kp",Amount:' + v + 'd,Operation:0,Slot:"legs",UUID:[I;' + u + ']}'
  event.smithing(Item.of('deeperdarker:warden_leggings', '{AttributeModifiers:[' + m('minecraft:generic.armor', 4, '1,2,3,40') + ',' + m('minecraft:generic.armor_toughness', 1, '1,2,3,41') + ',' + m('minecraft:generic.knockback_resistance', 0.1, '1,2,3,42') + ',' + m('minecraft:generic.movement_speed', 0.01, '1,2,3,43') + ']}'),
    'deeperdarker:warden_upgrade_smithing_template', 'minecraft:netherite_leggings', 'deeperdarker:reinforced_echo_shard').id('kp:ajenas/warden_leggings')
})

// Las mejoras con titanita de souls (+1 por nivel hasta 5, a cualquier espada, hacha, arco o armadura) se saltaban los escalones.
// La guadaña olvidada usaba su receta original sin placa: ahora va como las demás legendarias (escalón 4).
ServerEvents.recipes(event => {
  event.remove({ type: 'soulsweapons:smithing_item_upgrade' })
  event.remove({ id: 'soulsweapons:forlorn_scythe' })
  event.shapeless('soulsweapons:forlorn_scythe', ['minecraft:netherite_scrap', 'minecraft:netherite_scrap', '#soulsweapons:lord_soul', '#c:wood_sticks', '#c:wood_sticks', 'kubejs:placa_epica']).id('kp:arma/soulsweapons_forlorn_scythe')
})
