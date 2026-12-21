// Sin cama ni spawnpoint se reaparece en el spawn del mundo, que es la sala de espera del cielo: llevarlo al santuario.
PlayerEvents.respawned(event => {
  var p = event.player, server = p.getServer(), d = server.persistentData
  if (!p.persistentData.getBoolean('kp_viajo') || p.getRespawnPosition() || !d.getBoolean('kp_sitio')) return
  var nombre = p.username
  server.scheduleInTicks(2, () => server.runCommandSilent('execute in minecraft:overworld run tp ' + nombre + ' ' + (d.getInt('kp_sx') + 0.5) + ' ' + d.getInt('kp_sy') + ' ' + (d.getInt('kp_sz') + 0.5)))
})

// Tiempo de gracia al reaparecer: 10 s sin recibir daño (pedido 2026-12-20).
// Resistencia V sola no basta: el daño de hechizos y de varios mods ignora la Resistencia, así que se cancela todo golpe.
// Se guarda la hora real (no ticks) para que un reinicio no deje a nadie invulnerable.
var GRACIA_MS = 10000
PlayerEvents.respawned(event => {
  var p = event.player, nombre = p.username, server = p.getServer()
  p.persistentData.putLong('kp_gracia', Date.now() + GRACIA_MS)
  server.scheduleInTicks(3, () => server.runCommandSilent('effect give ' + nombre + ' minecraft:resistance 10 4 true'))
  p.setStatusMessage(Text.of('Gracia: 10 s sin recibir daño').green())
})
EntityEvents.hurt('minecraft:player', event => {
  if (Date.now() < event.entity.persistentData.getLong('kp_gracia')) event.cancel()
})
