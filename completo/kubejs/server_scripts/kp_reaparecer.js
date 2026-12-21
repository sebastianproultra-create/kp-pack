// Sin cama ni spawnpoint se reaparece en el spawn del mundo, que es la sala de espera del cielo: llevarlo al santuario.
PlayerEvents.respawned(event => {
  var p = event.player, server = p.getServer(), d = server.persistentData
  if (!p.persistentData.getBoolean('kp_viajo') || p.getRespawnPosition() || !d.getBoolean('kp_sitio')) return
  var nombre = p.username
  server.scheduleInTicks(2, () => server.runCommandSilent('execute in minecraft:overworld run tp ' + nombre + ' ' + (d.getInt('kp_sx') + 0.5) + ' ' + d.getInt('kp_sy') + ' ' + (d.getInt('kp_sz') + 0.5)))
})

// Tiempo de gracia al reaparecer: 10 s sin recibir daño (pedido 2026-12-20).
PlayerEvents.respawned(event => {
  var nombre = event.player.username, server = event.player.getServer()
  server.scheduleInTicks(3, () => server.runCommandSilent('effect give ' + nombre + ' minecraft:resistance 10 4 true'))
})
