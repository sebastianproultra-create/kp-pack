// Materiales del Witcher que no tenían fuente razonable: dimeritium solo salía en cofres de guarida
// y el mineral de meteorito casi no se genera. Ahora ambos se pueden fabricar minando.
ServerEvents.recipes(event => {
  event.shapeless('2x witcher_rpg:dimeritium_ingot', ['8x witcher_rpg:dark_iron_ingot', 'mythicmetals:unobtainium']).id('kp:material/dimeritium')
  event.shapeless('2x witcher_rpg:meteorite_ingot', ['4x witcher_rpg:dark_iron_ingot', '4x #witcher_rpg:silver_ingots']).id('kp:material/meteorito')
})
