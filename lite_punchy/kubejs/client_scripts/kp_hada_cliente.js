// Puente del hada (mod kp_hada): recibe del servidor (kp_hada_skins.js) las hadas reclamadas y las del santuario.
;(function () {
  var Hada = Java.loadClass('kp.hada.Hada')
  NetworkEvents.dataReceived('kp_hada_skins', function (event) { Hada.reclamadas(String(event.data.getString('d'))) })
  NetworkEvents.dataReceived('kp_hada_guia', function (event) { Hada.guia(String(event.data.getString('c')), event.data.getInt('e')) })
  NetworkEvents.dataReceived('kp_hada_santuario', function (event) { Hada.santuario(String(event.data.getString('d'))) })
})()
