// Materiales del Witcher que no tenían fuente razonable: dimeritium solo salía en cofres de guarida
// y el mineral de meteorito casi no se genera. Ahora ambos se pueden fabricar minando.
ServerEvents.recipes(event => {
  event.shapeless('2x witcher_rpg:dimeritium_ingot', ['8x witcher_rpg:dark_iron_ingot', 'mythicmetals:unobtainium']).id('kp:material/dimeritium')
  event.shapeless('2x witcher_rpg:meteorite_ingot', ['4x witcher_rpg:dark_iron_ingot', '4x #witcher_rpg:silver_ingots']).id('kp:material/meteorito')
  // Cuero endurecido sin panal (la original del mod tiene el patrón mal y no se puede fabricar).
  event.shaped('more_rpg_classes:hardened_leather', [' S ', 'CLC', ' S '], { S: 'minecraft:string', C: 'minecraft:coal', L: 'minecraft:leather' }).id('kp:material/cuero_endurecido')
})
