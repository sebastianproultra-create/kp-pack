// Generado por kp-ajustes/patchouli.py
var Registro = Java.loadClass('vazkii.patchouli.client.book.ClientBookRegistry')

ClientEvents.tick(function (event) {
  var pantalla = Client.screen
  if (!pantalla || String(pantalla.getClass().getSimpleName()) != 'GuiBookLanding') return
  if (String(pantalla.book.id) != 'kpdiario:diario') return
  Registro.INSTANCE.displayBookGui(pantalla.book.id, new ResourceLocation('kpdiario', 'cuaderno'), 0)
})
