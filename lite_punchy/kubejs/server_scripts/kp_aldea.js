// Comercios de aldea para el RPG: mapas a mazmorras, pociones y compra de materiales de etapa por esmeraldas.
// Nada de armaduras, placas ni trofeos: la progresión sigue pasando por jefes y forja (kp_aldeanos.js filtra armaduras).
MoreJSEvents.villagerTrades(event => {
  var mapa = (nivel, esmeraldas, destino) => event.addTrade('minecraft:cartographer', nivel,
    VillagerUtils.createStructureMapTrade([TradeItem.of('minecraft:emerald', esmeraldas), 'minecraft:compass'], destino))
  mapa(2, 10, '#betterdungeons:better_dungeons')
  mapa(3, 16, '#nova_structures:creeping_crypt')
  mapa(3, 18, '#dungeons_arise:explorer_maps/monastery')
  mapa(4, 24, '#dungeons_arise:explorer_maps/keep_kayra')
  mapa(5, 32, '#dungeons_arise:explorer_maps/shiraz_palace')

  var pocion = (nivel, esmeraldas, tipo) => event.addTrade('minecraft:cleric', nivel,
    [TradeItem.of('minecraft:emerald', esmeraldas), 'minecraft:glass_bottle'], Item.of('minecraft:potion', '{Potion:"minecraft:' + tipo + '"}'))
      .maxUses(4)
  pocion(1, 4, 'healing')
  pocion(2, 6, 'regeneration')
  pocion(3, 8, 'fire_resistance')
  pocion(4, 10, 'strong_healing')

  // Los aldeanos compran lo raro: da salida a los sobrantes sin vender progresión.
  ;['mythril', 'osmium', 'prometheum', 'kyber', 'runite', 'carmot', 'adamantite'].forEach(m =>
    event.addTrade('minecraft:armorer', 3, ['mythicmetals:' + m + '_ingot'], TradeItem.of('minecraft:emerald', 6)).maxUses(4))
  event.addTrade('minecraft:weaponsmith', 4, ['minecraft:blaze_rod', 'minecraft:blaze_rod'], 'minecraft:emerald').maxUses(12)
  event.addTrade('minecraft:toolsmith', 3, ['minecraft:diamond'], TradeItem.of('minecraft:emerald', 4)).maxUses(6)
})
