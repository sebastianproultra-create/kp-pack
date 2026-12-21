// Ritmo de combate: pasiva del Forcemaster con puños (pedido 2026-12-21). Alcance corto y poco daño por golpe: esto le deja pegar y salir.
// Lo llama kp_desafio (mod kp_dano) después de los bonus de conjunto.
;(function () {
  var PUNO = /^(forcemaster_rpg:.*knuckle|gauntlets:.*gauntlet|mcdw:gauntlet_.*)$/
  var GOLPES = 4           // golpes seguidos para armar la Guardia
  var SEGUIDOS = 60        // ticks máximos entre golpe y golpe
  var GUARDIA_DURA = 200   // si nadie te pega en 10 s se pierde
  var GUARDIA_RECARGA = 160
  var GUARDIA_DANO = 0.5
  var estado = {}

  function esPunos(p) { return PUNO.test(String(p.mainHandItem.id)) && global.kpClaseDe(p) == 'forcemaster' }
  function de(p) { var id = String(p.uuid); return estado[id] || (estado[id] = { golpes: 0, ultimo: -9999, guardia: -9999, recarga: 0 }) }

  function pega(p, victima, t) {
    p.potionEffects.add('minecraft:speed', 40, 0, false, false)
    if (!victima.isPlayer() && !(global.kpJefes && global.kpJefes[String(victima.type)])) victima.potionEffects.add('minecraft:slowness', 30, 1, false, false)
    var s = de(p)
    // Un golpe en área o en varias partes cuenta una vez.
    if (s.ultimo === t) return
    s.golpes = t - s.ultimo <= SEGUIDOS ? s.golpes + 1 : 1
    s.ultimo = t
    if (s.golpes < GOLPES || t < s.recarga || t < s.guardia) return
    s.golpes = 0
    s.guardia = t + GUARDIA_DURA
    p.setStatusMessage(Text.of('Guardia lista: el próximo golpe te hace la mitad').aqua())
  }

  global.kpRitmo = function (victima, fuente, golpe) {
    var a = fuente.actual
    if (!a || a == victima || golpe <= 0) return golpe
    if (a.isPlayer() && String(fuente.getType()) == 'player' && esPunos(a)) pega(a, victima, a.server.getTickCount())
    if (victima.isPlayer() && a.isLiving()) {
      var s = estado[String(victima.uuid)], t = victima.server.getTickCount()
      if (s && t < s.guardia && esPunos(victima)) {
        s.guardia = -9999
        s.recarga = t + GUARDIA_RECARGA
        s.golpes = 0
        victima.setStatusMessage(Text.of('¡Guardia!').gold())
        return golpe * GUARDIA_DANO
      }
    }
    return golpe
  }

  PlayerEvents.loggedOut(event => { delete estado[String(event.player.uuid)] })
  PlayerEvents.respawned(event => { delete estado[String(event.player.uuid)] })
})()
