// Escalones de la mochila atados a las etapas: cuero (E1) → hierro (E2) → oro (E3) → diamante (E4) → netherite (E5).
ServerEvents.recipes(event => {
  event.remove({ id: 'travelersbackpack:iron_tier_upgrade' })
  event.remove({ id: 'travelersbackpack:gold_tier_upgrade' })
  event.remove({ id: 'travelersbackpack:diamond_tier_upgrade' })
  event.remove({ id: 'travelersbackpack:netherite_tier_upgrade' })

  event.shaped('travelersbackpack:iron_tier_upgrade', ['AEA', 'ABA', 'AAA'], {
    A: '#c:iron_ingots', E: 'kubejs:esencia_mazmorra', B: 'travelersbackpack:blank_upgrade'
  }).id('kp:mochila_hierro')
  // Alternativa sin jefe: fragmentos de coraza en vez de la esencia (pedido 2026-12-27).
  event.shaped('travelersbackpack:iron_tier_upgrade', ['FAF', 'ABA', 'FAF'], {
    A: '#c:iron_ingots', F: 'kubejs:fragmento_coraza', B: 'travelersbackpack:blank_upgrade'
  }).id('kp:mochila_hierro_coraza')
  event.shaped('travelersbackpack:gold_tier_upgrade', ['AMA', 'MBM', 'AMA'], {
    A: '#c:gold_ingots', M: '#kp:metal_raro', B: 'travelersbackpack:blank_upgrade'
  }).id('kp:mochila_oro')
  event.shaped('travelersbackpack:diamond_tier_upgrade', ['DCD', 'DBD', 'DND'], {
    D: '#c:diamonds', C: '#kp:cristal_pulido', N: 'minecraft:netherite_ingot', B: 'travelersbackpack:blank_upgrade'
  }).id('kp:mochila_diamante')
  event.smithing('travelersbackpack:netherite_tier_upgrade', '#kp:cristal_pulido_olvidado', 'travelersbackpack:blank_upgrade', 'minecraft:netherite_ingot')
    .id('kp:mochila_netherite')
})
