// Anota en el log del servidor cada pelea de jefe (duración, jugadores cerca) y cada muerte de jugador junto a un jefe, para ajustar el balance con datos reales.
(function () {
  function jefe(e) { return global.kpJefes && global.kpJefes[String(e.type)] }
  function cerca2(a, b) {
    var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z
    return dx * dx + dy * dy + dz * dz
  }

  EntityEvents.spawned(function (event) {
    var e = event.entity
    if (!jefe(e)) return
    e.persistentData.putLong('kp_reg_inicio', Date.now())
  })

  EntityEvents.death(function (event) {
    var e = event.entity
    if (e.isPlayer()) {
      var jefes = e.level.getEntitiesWithin(e.boundingBox.inflate(40, 20, 40))
      for (var i = 0; i < jefes.length; i++) {
        if (jefe(jefes[i])) {
          console.log('KPREG muerte jugador=' + e.name.string + ' jefe=' + jefes[i].type + ' vida_jefe=' + Math.round(jefes[i].health) + '/' + Math.round(jefes[i].maxHealth))
          return
        }
      }
      return
    }
    if (!jefe(e)) return
    var ini = e.persistentData.getLong('kp_reg_inicio')
    var cerca = []
    e.level.players.forEach(function (p) { if (cerca2(p, e) < 64 * 64) cerca.push(p.name.string) })
    console.log('KPREG jefe_caido=' + e.type + ' segundos=' + (ini ? Math.round((Date.now() - ini) / 1000) : '?') + ' jugadores=' + cerca.length + ' (' + cerca.join(',') + ')')
  })
})()
