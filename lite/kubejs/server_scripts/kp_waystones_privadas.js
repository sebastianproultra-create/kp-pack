// Waystones privadas (pedido 2026-12-21): si el nombre termina en "privada" (con o sin paréntesis), solo quien la colocó puede activarla,
// usarla o romperla; a los demás se les borra de su lista. Quitando "(privada)" del nombre vuelve a ser normal.
var KPW_PWM = Java.loadClass('net.blay09.mods.waystones.core.PlayerWaystoneManager')
var KPW_PRIVADA = /\(?privad[ao]\)?\s*$/i

function kpwDe(level, pos) {
  var be = level.getBlockEntity(pos)
  if (be && be.getWaystone) return be.getWaystone()
  be = level.getBlockEntity(pos.below())
  if (be && be.getWaystone) return be.getWaystone()
  return null
}

function kpwAjena(w, p) {
  return w != null && w.hasOwner() && KPW_PRIVADA.test(String(w.getName())) && !w.isOwner(p) && !p.isCreative()
}

function kpwBloquear(event) {
  if (!/waystone$/.test(String(event.block.id))) return
  var p = event.player
  if (!p || !kpwAjena(kpwDe(event.level, event.block.pos), p)) return
  p.setStatusMessage(Text.of('Esta waystone es privada').red())
  event.cancel()
}

BlockEvents.rightClicked(event => kpwBloquear(event))
BlockEvents.broken(event => kpwBloquear(event))

ServerEvents.tick(event => {
  if (event.server.tickCount % 40 != 0) return
  event.server.players.forEach(p => {
    var quitar = []
    KPW_PWM.getWaystones(p).forEach(w => { if (kpwAjena(w, p)) quitar.push(w) })
    quitar.forEach(w => KPW_PWM.deactivateWaystone(p, w))
  })
})
