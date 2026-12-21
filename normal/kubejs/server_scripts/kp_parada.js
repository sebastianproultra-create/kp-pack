// La parada con escudo (kp_dano, Parada.java) solo aturde al enemigo si quien la hace es paladín.
var KpParada = Java.loadClass('kp.dano.Parada')
PlayerEvents.tick(event => {
  if (event.server.getTickCount() % 20 == 7) KpParada.aturde(event.player, !!global.kpClaseDe && String(global.kpClaseDe(event.player)) == 'paladin')
})
