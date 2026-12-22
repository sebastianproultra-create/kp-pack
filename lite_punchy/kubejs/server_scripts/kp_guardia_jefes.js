// Guardia (pedido 2026-12-22): el Cazador de Día y el Merodeador Nocturno aparecían antes de tiempo.
// Solo los crea el Orbe del Caos al volar (ChaosOrbEntity); el bloqueo de kp_jefes.js no lo frenó, así que
// antes de la etapa 5 se cancela el orbe volador y los jefes, se devuelve el orbe a quien lo lanzó y se anota quién fue.
var KPGJ_JEFES = ['soulsweapons:day_stalker', 'soulsweapons:night_prowler', 'soulsweapons:chaos_orb_entity']

EntityEvents.spawned(event => {
  var en = event.entity
  var id = String(en.type)
  if (KPGJ_JEFES.indexOf(id) < 0) return
  var server = event.server
  if (global.kpEtapa && global.kpEtapa(server) >= 5) return
  var cerca = []
  var cercano = null
  var dmin = 1e9
  server.players.forEach(q => {
    var d = q.distanceToEntity(en)
    cerca.push(q.username + ':' + Math.floor(d))
    if (q.level == en.level && d < dmin) { dmin = d; cercano = q }
  })
  console.log('KPGJ cancelado ' + id + ' ' + Math.floor(en.x) + ' ' + Math.floor(en.y) + ' ' + Math.floor(en.z) + ' cerca ' + cerca.join(','))
  event.cancel()
  if (id == 'soulsweapons:chaos_orb_entity' && cercano && dmin < 6) {
    cercano.give(Item.of('soulsweapons:chaos_orb'))
    cercano.setStatusMessage(Text.red('El Orbe del Caos aún no despierta: el mundo está en la etapa ' + global.kpEtapa(server) + '.'))
  }
})
