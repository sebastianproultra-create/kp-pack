// Metales raros piden pico de diamante; épicos piden nivel 4 (netherite, mythril, adamantita...).
ServerEvents.tags('block', event => {
  event.add('minecraft:needs_diamond_tool', ['kyber_ore', 'calcite_kyber_ore', 'runite_ore', 'deepslate_runite_ore', 'osmium_ore',
    'prometheum_ore', 'carmot_ore', 'stormyx_ore', 'blackstone_stormyx_ore'].map(o => 'mythicmetals:' + o))
  event.add('minecraft:needs_diamond_tool', ['witcher_rpg:meteorite_ore', 'mebahelcreaturesdraugr:ebony_ore'])
  event.add('fabric:needs_tool_level_4', ['orichalcum_ore', 'deepslate_orichalcum_ore', 'smooth_basalt_orichalcum_ore',
    'tuff_orichalcum_ore', 'starrite_ore', 'calcite_starrite_ore'].map(o => 'mythicmetals:' + o))
})

// Picos con nivel recortado: el bronce no pica nada que pida hierro; los de nivel 4 que salen antes del Nether
// (piedra lunar, mitril, adamantita, platino estelar) no pican lo que pide nivel 4: eso queda para la netherita.
const NIVEL_PICO = { 'mythicmetals:bronze_pickaxe': 1, 'soulsweapons:moonstone_pickaxe': 3, 'mythicmetals:mythril_pickaxe': 3,
  'mythicmetals:mythril_drill': 3, 'mythicmetals:adamantite_pickaxe': 3, 'mythicmetals:star_platinum_pickaxe': 3 }
const NOMBRE_PICO = { 'mythicmetals:bronze_pickaxe': 'bronce', 'soulsweapons:moonstone_pickaxe': 'piedra lunar', 'mythicmetals:mythril_pickaxe': 'mitril',
  'mythicmetals:mythril_drill': 'mitril', 'mythicmetals:adamantite_pickaxe': 'adamantita', 'mythicmetals:star_platinum_pickaxe': 'platino estelar' }
const nivelBloque = b => b.hasTag('fabric:needs_tool_level_4') ? 4 : b.hasTag('minecraft:needs_diamond_tool') ? 3
  : b.hasTag('minecraft:needs_iron_tool') ? 2 : b.hasTag('minecraft:needs_stone_tool') ? 1 : 0
BlockEvents.broken(event => {
  var p = event.player
  if (!p || p.isCreative()) return
  var pico = String(p.mainHandItem.id)
  var tope = NIVEL_PICO[pico]
  if (tope === undefined || nivelBloque(event.block) <= tope) return
  p.setStatusMessage(Text.of('Tu pico de ' + NOMBRE_PICO[pico] + ' no es lo bastante fuerte para esto').red())
  event.cancel()
})
