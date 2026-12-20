// Menos creepers cerca de las casas: la cama (punto de reaparición) de cada jugador conectado marca su casa.
const RADIO_CASA = 64
const PROB_BLOQUEO = 0.75

EntityEvents.checkSpawn('minecraft:creeper', event => {
  if (String(event.type) !== 'NATURAL') return
  if (Math.random() >= PROB_BLOQUEO) return
  var dim = String(event.level.dimension)
  for (var p of event.level.server.players) {
    var cama = p.getRespawnPosition()
    if (!cama || String(p.getRespawnDimension().location()) !== dim) continue
    var dx = cama.x - event.x
    var dz = cama.z - event.z
    if (dx * dx + dz * dz < RADIO_CASA * RADIO_CASA) {
      event.cancel()
      return
    }
  }
})
