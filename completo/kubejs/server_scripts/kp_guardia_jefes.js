// Guardia (pedido 2026-12-22): los jefes de etapa 5 aparecían solos cerca del Pueblo KP sin usar el Orbe del Caos.
// Antes de la etapa 5 se cancela su aparición y se anota dónde, quién estaba cerca.
var KPGJ_JEFES = ['soulsweapons:day_stalker', 'soulsweapons:night_prowler']

EntityEvents.spawned(event => {
  var en = event.entity
  if (KPGJ_JEFES.indexOf(String(en.type)) < 0) return
  var server = event.server
  if (global.kpEtapa && global.kpEtapa(server) >= 5) return
  var cerca = []
  server.players.forEach(q => cerca.push(q.username + ':' + Math.floor(q.distanceToEntity(en))))
  console.log('KPGJ cancelado ' + en.type + ' ' + Math.floor(en.x) + ' ' + Math.floor(en.y) + ' ' + Math.floor(en.z) + ' cerca ' + cerca.join(','))
  event.cancel()
})
