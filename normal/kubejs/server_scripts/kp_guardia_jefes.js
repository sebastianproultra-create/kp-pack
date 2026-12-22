// Guardia (pedido 2026-12-22): los jefes de etapa 5 aparecían solos cerca del Pueblo KP sin usar el Orbe del Caos.
// Antes de la etapa 5 se cancela su aparición y se anota dónde, quién estaba cerca y qué código lo generó.
var KPGJ_JEFES = ['soulsweapons:day_stalker', 'soulsweapons:night_prowler']
var KPGJ_HILO = Java.loadClass('java.lang.Thread')

EntityEvents.spawned(event => {
  var en = event.entity
  if (KPGJ_JEFES.indexOf(String(en.type)) < 0) return
  var server = event.server
  if (global.kpEtapa && global.kpEtapa(server) >= 5) return
  var cerca = []
  server.players.forEach(q => cerca.push(q.username + ':' + Math.floor(q.distanceToEntity(en))))
  var pila = []
  var tr = KPGJ_HILO.currentThread().getStackTrace()
  for (var i = 0; i < tr.length && pila.length < 8; i++) {
    var c = String(tr[i].getClassName())
    if (/^(java|jdk|sun|dev\.latvian|org\.mozilla|net\.minecraft\.server\.MinecraftServer)/.test(c)) continue
    pila.push(c.replace(/^.*\./, '') + '.' + tr[i].getMethodName())
  }
  console.log('KPGJ cancelado ' + en.type + ' ' + Math.floor(en.x) + ' ' + Math.floor(en.y) + ' ' + Math.floor(en.z) + ' cerca ' + cerca.join(',') + ' pila ' + pila.join(' < '))
  event.cancel()
})
