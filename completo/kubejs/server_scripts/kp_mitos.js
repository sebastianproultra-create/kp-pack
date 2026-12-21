// Ajustes de Myths of the Sea (pedido 2026-12-20).

// Bunyip: el mod lo pone común en pantanos (30 ❤, agresivo); se deja aparecer solo 1 de cada 3.
EntityEvents.checkSpawn('myths_of_the_sea:bunyip', event => {
  if (Math.random() < 0.67) event.cancel()
})

// Corazón del Leviatán: el mod sube la vida BASE +2 ❤ hasta 5 veces (+10 ❤). Tope: 2 corazones (+4 ❤).
// Se mira la vida base y no su contador, que se reinicia al volver del End sin bajar la vida.
ItemEvents.rightClicked('myths_of_the_sea:leviathan_heart', event => {
  var p = event.player
  if (p.getAttribute('minecraft:generic.max_health').getBaseValue() >= 28) {
    p.setStatusMessage(Text.of('Tu cuerpo no resiste otro Corazón del Leviatán.').red())
    event.cancel()
  }
})
