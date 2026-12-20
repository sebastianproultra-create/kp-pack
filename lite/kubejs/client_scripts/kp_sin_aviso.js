// Enhanced Celestials 5.0.3.3 abre su anuncio de EC2 en cada entrada al mundo y no tiene opción para apagarlo.
ClientEvents.tick(event => {
  var s = Client.screen
  if (s && String(s.getClass().getName()).endsWith('EC2AnnouncementScreen')) Client.setScreen(null)
})
