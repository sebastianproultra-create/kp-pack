// Pelea retadora pero justa contra cualquier mob: más daño con armadura alta y cuando te rodean varios, con tope por golpe.
(function () {
  var BASE_ARMADURA = 10     // por debajo de esta armadura no hay extra
  var POR_ARMADURA = 0.02    // +2% de daño por punto de armadura sobre la base
  var POR_ETAPA = 0.15       // +15% de daño de mobs por cada etapa del mundo (fuera del tope MAX_MULT: E5 = x1,6)
  var VIDA_ETAPA = 0.25      // +25% de vida por etapa al aparecer (E5 = +100% sobre VIDA_BASE)
  var LIBRES = 2             // enemigos que te pueden atacar a la vez sin castigo
  var POR_ENEMIGO = 0.15     // +15% de daño por cada enemigo de más
  var MAX_MULT = 1.9
  var TOPE_GOLPE = 0.45      // un solo golpe nunca pasa de este % de tu vida máxima
  var TOPE_JEFE = 0.4        // ni un jefe te mata en menos de tres golpes seguidos estando con vida llena
  var RADIO = 10
  var DANO_BASE = 1        // todos los monstruos normales, desde la etapa 1 (1,15 hasta 2026-12-26: morían demasiado)
  // Los que más matan según el registro de Holy (2026-12-27) pegan menos. El primero que encaje manda.
  var SUAVES = [
    [0.8, /^(mebahelcreaturesdraugr:(draugr|draugr_archer|skeleton_warrior)|takesapillage:(legioner|archer)|graveyard:(wraith|corrupted_vindicator)|naturalist:bear)$/],
    [0.9, /^(minecraft:skeleton|naturalist:(black_bear|tiger)|mebahelcreaturesdraugr:.*|enderzoology:fallen_(knight|mount)|graveyard:(acolyte|corrupted_pillager)|mobs_of_mythology:kobold_warrior)$/]
  ]
  function suave(id) { for (var i = 0; i < SUAVES.length; i++) if (SUAVES[i][1].test(id)) return SUAVES[i][0]; return 1 }
  var VIDA_BASE = 0.2
  var avisos = {}
  var reloj = 0

  ServerEvents.tick(function () { reloj++ })

  EntityEvents.spawned(function (event) {
    var e = event.entity
    if (!e.isLiving() || !e.isMonster() || (global.kpJefes && global.kpJefes[String(e.type)]) || e.persistentData.getBoolean('kp_fuerte')) return
    e.persistentData.putBoolean('kp_fuerte', true)
    var server = event.server, id = String(e.uuid)
    server.scheduleInTicks(2, function () {
      if (!e.alive) return
      var vida = VIDA_BASE + (global.kpEtapa ? global.kpEtapa(server) - 1 : 0) * VIDA_ETAPA
      server.runCommandSilent('attribute ' + id + ' minecraft:generic.max_health modifier add 6b70a1c2-0000-4000-8000-00000000cafe kp ' + vida + ' multiply')
      e.setHealth(e.maxHealth)
    })
  })

  // KubeJS no deja cambiar el daño en Fabric: lo hace el mod kp_dano, con el daño ya pasado por la armadura.
  Java.loadClass('kp.dano.Dano').poner(function (victima, fuente, golpe) {
    var g = reto(victima, fuente, golpe)
    if (global.kpDragon) g = global.kpDragon(victima, fuente, g)
    if (global.kpArma) g = global.kpArma(victima, fuente, g)
    if (global.kpMago) g = global.kpMago(victima, fuente, g)
    // Los bonus de conjunto (kp_conjuntos.js) van encima.
    if (global.kpConjunto) g = global.kpConjunto(victima, fuente, g)
    return global.kpRitmo ? global.kpRitmo(victima, fuente, g) : g
  })

  function reto(victima, fuente, golpe) {
    if (!victima.isPlayer()) return golpe
    var atacante = fuente.actual
    if (!atacante || atacante.isPlayer() || !atacante.isLiving()) return golpe
    if (global.kpJefes && global.kpJefes[String(atacante.type)]) {
      if (global.kpDanoJefe) golpe *= global.kpDanoJefe(victima)
      if (global.kpDanoExtra && global.kpDanoExtra[String(atacante.type)]) golpe *= global.kpDanoExtra[String(atacante.type)]
      return Math.min(golpe, victima.maxHealth * TOPE_JEFE)
    }

    var mult = 1 + Math.max(0, victima.armorValue - BASE_ARMADURA) * POR_ARMADURA
    var cerca = victima.level.getEntitiesWithin(victima.boundingBox.inflate(RADIO, 4, RADIO))
    var n = 0
    for (var i = 0; i < cerca.length; i++) {
      var e = cerca[i]
      if (e.isLiving() && !e.isPlayer() && e.target && String(e.target.uuid) == String(victima.uuid)) n++
    }
    mult += Math.max(0, n - LIBRES) * POR_ENEMIGO
    mult = Math.min(mult, MAX_MULT) * DANO_BASE * suave(String(atacante.type)) * (1 + (global.kpEtapa ? global.kpEtapa(victima.server) - 1 : 0) * POR_ETAPA)

    var dano = Math.min(golpe * mult, victima.maxHealth * TOPE_GOLPE)

    var id = String(victima.uuid)
    if (n >= LIBRES + 2 && reloj - (avisos[id] || -1000) > 100) {
      avisos[id] = reloj
      victima.setStatusMessage(Text.of('Te rodean ' + n + ' enemigos: retrocede o pide ayuda').red())
    }
    return dano
  }
})()
