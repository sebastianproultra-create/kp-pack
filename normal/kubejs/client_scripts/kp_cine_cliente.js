// Escenas de la intro y el final (kp_historia.js en el servidor): mueve la cámara y esconde la interfaz.
;(function () {
  var Cine = Java.loadClass('kp.dano.Cine')
  var oculta = false, antes = false
  var Video = Java.loadClass('kp.dano.Video')
  NetworkEvents.dataReceived('kp_video', function () { Video.iniciar() })

  NetworkEvents.dataReceived('kp_cine', function (event) {
    Cine.iniciar(String(event.data.getString('k')))
  })

  var Actores = Java.loadClass('kp.dano.Actores')
  NetworkEvents.dataReceived('kp_actor', function (event) {
    var d = event.data
    if (d.getBoolean('quitar')) Actores.quitar()
    else if (d.contains('item')) Actores.mano(String(d.getString('quien')), String(d.getString('item')))
    else if (d.contains('ir')) Actores.ir(String(d.getString('quien')), d.getDouble('x'), d.getDouble('y'), d.getDouble('z'), d.getDouble('giro'), d.getBoolean('sentar'), String(d.getString('luego')))
    else if (d.contains('modo') && !d.contains('skin')) Actores.modo(d.contains('quien') ? String(d.getString('quien')) : '', String(d.getString('modo')), d.contains('giro') ? d.getDouble('giro') : 0 / 0)
    else Actores.poner(String(d.getString('skin')), d.getBoolean('delgado'), d.getDouble('x'), d.getDouble('y'), d.getDouble('z'), d.getDouble('giro'), d.getBoolean('sentado'), d.contains('modo') ? String(d.getString('modo')) : 'quieto')
  })

  ClientEvents.tick(function () {
    var activa = Cine.activa() || Video.activo()
    if (activa == oculta) return
    oculta = activa
    if (activa) antes = Client.options.hideGui
    Client.options.hideGui = activa ? true : antes
  })
})()
