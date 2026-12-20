// Generado por kp-ajustes/patchouli.py: reparte el Diario del cazador y desbloquea sus páginas (etapa del mundo y jefes derrotados).
(function () {
  var JEFES = ["mutantmonsters:mutant_zombie", "mutantmonsters:mutant_skeleton", "soulsweapons:draugr_boss", "soulsweapons:night_shade", "minecraft:elder_guardian", "bosses_of_mass_destruction:void_blossom", "mebahelcreaturesdraugr:draugr_overlord", "aquamirae:maze_mother", "soulsweapons:returning_knight", "bosses_of_mass_destruction:lich", "aquamirae:captain_cornelia", "graveyard:lich", "soulsweapons:moonknight", "minecraft:warden", "bosses_of_mass_destruction:gauntlet", "soulsweapons:chaos_monarch", "mebahelcreaturesdraugr:skeletal_dragon", "soulsweapons:accursed_lord_boss", "mutantmonsters:mutant_enderman", "minecraft:wither", "bosses_of_mass_destruction:obsidilith", "soulsweapons:day_stalker", "soulsweapons:night_prowler", "minecraft:ender_dragon"]
  var NBT = '{"patchouli:book":"kpdiario:diario"}'
  var reloj = 0

  function dar(server, p, logro) {
    server.runCommandSilent('advancement grant ' + p.username + ' only kubejs:diario/' + logro)
  }

  function marcar(server, p, logro, si) {
    server.runCommandSilent('advancement ' + (si ? 'grant ' : 'revoke ') + p.username + ' only kubejs:diario/' + logro)
  }

  var vista = {}
  PlayerEvents.loggedIn(function (event) { delete vista[String(event.player.uuid)] })
  ServerEvents.tick(function (event) {
    if (++reloj % 100 != 0) return
    event.server.players.forEach(function (p) {
      var etapa = global.kpEtapaJugador ? global.kpEtapaJugador(p) : 1
      // Solo se tocan los logros cuando cambia la etapa (o al conectarse): antes eran 9 comandos por jugador cada 5 s.
      if (vista[String(p.uuid)] === etapa) return
      vista[String(p.uuid)] = etapa
      for (var i = 1; i <= 5; i++) marcar(event.server, p, 'etapa_' + i, i <= etapa)
      for (var i = 1; i <= 4; i++) marcar(event.server, p, 'rotas_' + i, i == etapa)
    })
  })

  EntityEvents.death(function (event) {
    var n = JEFES.indexOf(String(event.entity.type)) + 1
    if (!n) return
    var e = event.entity
    event.level.players.forEach(function (p) {
      var dx = p.x - e.x, dy = p.y - e.y, dz = p.z - e.z
      if (!p.isSpectator() && dx * dx + dy * dy + dz * dz < 64 * 64) dar(event.server, p, 'derrotado_' + n)
    })
  })

  PlayerEvents.loggedIn(function (event) {
    var p = event.player
    if (p.persistentData.getBoolean('kp_diario_dado')) return
    p.persistentData.putBoolean('kp_diario_dado', true)
    p.give(Item.of('patchouli:guide_book', NBT))
  })

  ServerEvents.recipes(function (event) {
    event.shapeless(Item.of('patchouli:guide_book', NBT), ['minecraft:book', 'minecraft:feather', 'minecraft:ink_sac']).id('kp:diario_cazador')
  })
})()
