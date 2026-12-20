// Sin cama ni spawnpoint se reaparece en el spawn del mundo, que es la sala de espera del cielo: llevarlo al santuario.
PlayerEvents.respawned(event => {
  var p = event.player, server = p.getServer(), d = server.persistentData
  if (!p.persistentData.getBoolean('kp_viajo') || p.getRespawnPosition() || !d.getBoolean('kp_sitio')) return
  var nombre = p.username
  server.scheduleInTicks(2, () => server.runCommandSilent('execute in minecraft:overworld run tp ' + nombre + ' ' + (d.getInt('kp_sx') + 0.5) + ' ' + d.getInt('kp_sy') + ' ' + (d.getInt('kp_sz') + 0.5)))
})
