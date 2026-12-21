// Cofres: el diamante y la netherite son escasos; los metales raros salen poco y solo en tesoros de mazmorra.
const TOPE = {
  'minecraft:diamond': 0.3, 'minecraft:netherite_scrap': 0.25, 'minecraft:ancient_debris': 0.3, 'minecraft:netherite_ingot': 0.15,
}
const METALES_RAROS = ['mythicmetals:mythril_ingot', 'mythicmetals:osmium_ingot', 'mythicmetals:prometheum_ingot', 'mythicmetals:kyber_ingot',
  'mythicmetals:runite_ingot', 'mythicmetals:carmot_ingot', 'mythicmetals:adamantite_ingot']
LootJS.modifiers(event => {
  var cofres = event.addLootTypeModifier(LootType.CHEST)
  Object.keys(TOPE).forEach(id => {
    cofres.modifyLoot(id, item => Math.random() < TOPE[id] ? item.withCount(1) : Item.empty)
  })
  // Cajas de pesca de Hybrid Aquatic (no son tipo cofre): mismo tope de diamante.
  event.addLootTableModifier(/^hybrid_aquatic:gameplay\/.*crate_treasure$/)
    .modifyLoot('minecraft:diamond', item => Math.random() < TOPE['minecraft:diamond'] ? item.withCount(1) : Item.empty)
  event.addLootTableModifier(/.*chests.*(treasure|tresure|vault|elite|boss).*/)
    .randomChance(1 / 6)
    .addWeightedLoot([1, 2], METALES_RAROS.map(m => Item.of(m)))
})

// Equipo en cofres: sin armadura vanilla; armas de diamante raras; netherite solo en el Nether o mazmorras difíciles; joyas de gema a la mitad.
const DIFICIL = 'nether|bastion|fortress|end_|/end|treasure|tresure|vault|elite|boss|obsidilith|wither'
const ARMADURA_VANILLA = /^minecraft:(leather|chainmail|iron|golden|diamond|netherite)_(helmet|chestplate|leggings|boots)$/
const ARMAS = '(wizards|paladins|rogues|archers|elemental_wizards_rpg|bards_rpg|witcher_rpg|simplyswords|farmersdelight|minecraft):'
const ARMA_DIAMANTE = new RegExp('^' + ARMAS + '(?!.*_(head|chest|legs|feet|helmet|chestplate|leggings|boots)$)(?!.*(pickaxe|shovel|hoe)$).*diamond.*')
const ARMA_NETHERITE = new RegExp('^' + ARMAS + '(?!.*_(head|chest|legs|feet|helmet|chestplate|leggings|boots)$)(?!.*(pickaxe|shovel|hoe)$).*netherite.*')
const JOYA_GEMA = /^jewelry:(ruby|sapphire|topaz|citrine|jade|tanzanite|emerald|diamond)_(ring|necklace)$/
const JOYA_JEFE = /^jewelry:(netherite_|unique_).*/
const quedarse = p => item => Math.random() < p ? item : Item.empty
const NETHER_END = 'nether|bastion|fortress|incendium|piglin|ruined_portal|end_|/end|nullscape'
const NETHERITE_MUNDO = /^minecraft:(ancient_debris|netherite_scrap|netherite_ingot|netherite_(pickaxe|axe|shovel|hoe|sword))$/
const UNICAS_WITCHER = /^witcher_rpg:(aerondight|azure_wrath|iris|reach_of_the_damned|ultimatum|winters_blade)_sword$/
LootJS.modifiers(event => {
  event.addLootTypeModifier(LootType.CHEST)
    .removeLoot(ARMADURA_VANILLA)
    .removeLoot(JOYA_JEFE)
    .modifyLoot(ARMA_DIAMANTE, quedarse(0.6))
    .modifyLoot(JOYA_GEMA, quedarse(0.5))
  // Manzana de Notch y tótem: siguen existiendo en cofres pero rarísimos y de a uno.
  event.addLootTypeModifier(LootType.CHEST)
    .modifyLoot('minecraft:enchanted_golden_apple', item => Math.random() < 0.03 ? item.withCount(1) : Item.empty)
    .modifyLoot('minecraft:totem_of_undying', item => Math.random() < 0.05 ? item.withCount(1) : Item.empty)
  // Bloque de diamante: se cambia por 1-2 diamantes sueltos con el mismo tope.
  event.addLootTypeModifier(LootType.CHEST)
    .modifyLoot('minecraft:diamond_block', item => Math.random() < TOPE['minecraft:diamond'] ? Item.of('minecraft:diamond', 1 + Math.floor(Math.random() * 2)) : Item.empty)
  // Netherite solo en cofres del Nether y del End.
  event.addLootTableModifier(new RegExp('^(?=.*chest)(?!.*(' + NETHER_END + ')).*'))
    .removeLoot(NETHERITE_MUNDO)
  // Escondites witcher: las únicas de escalón 4 se cambian por la espada witcher de diamante (escalón 2).
  event.addLootTableModifier(/^witcher_rpg:chests\/.*hideout.*/)
    .modifyLoot(UNICAS_WITCHER, item => Math.random() < 0.5 ? Item.of('witcher_rpg:diamond_witcher_sword') : Item.empty)
  event.addLootTableModifier(new RegExp('^(?=.*chest)(?!.*(' + DIFICIL + ')).*')).removeLoot(ARMA_NETHERITE)
  event.addLootTableModifier(new RegExp('^(?=.*chest)(?=.*(' + DIFICIL + ')).*')).modifyLoot(ARMA_NETHERITE, quedarse(0.25))
})

// Bastones draugr (sacerdote dragón, carne, atronachs): sin clase y con magia propia; fuera del juego.
const BASTON_SACERDOTE = /^mebahelcreaturesdraugr:staff\/.*_staff$/
LootJS.modifiers(event => {
  event.addLootTableModifier(/.*/).removeLoot(BASTON_SACERDOTE)
})
ServerEvents.recipes(event => {
  event.remove({ output: BASTON_SACERDOTE })
})
