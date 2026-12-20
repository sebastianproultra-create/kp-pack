// Chunky solo genera con el servidor vacío: con jugadores compite por la CPU y da tirones.
function kpChunkySiVacio(server) {
  server.scheduleInTicks(40, () => { if (server.players.size() == 0) server.runCommandSilent('chunky continue') })
}
PlayerEvents.loggedIn(event => event.server.runCommandSilent('chunky pause'))
PlayerEvents.loggedOut(event => kpChunkySiVacio(event.server))
ServerEvents.loaded(event => kpChunkySiVacio(event.server))
