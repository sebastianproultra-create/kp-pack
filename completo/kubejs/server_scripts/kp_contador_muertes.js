// Contador de muertes: se ve en la lista de jugadores (Tab).
ServerEvents.loaded(event => {
  var s = event.server
  s.runCommandSilent('scoreboard objectives add muertes deathCount {"text":"Muertes","color":"red"}')
  s.runCommandSilent('scoreboard objectives setdisplay list muertes')
})
