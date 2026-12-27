// Recetas de mods que cargan sus datos despues de kp_ajustes.jar: KubeJS se aplica por encima de todos.

const METALES_SMITHING = {
  orichalcum: 'mythicmetals:orichalcum_ingot',
  adamantite: 'mythicmetals:adamantite_ingot',
  star_platinum: 'mythicmetals:star_platinum'
}
const HERRAMIENTAS = ['sword', 'axe', 'pickaxe', 'shovel', 'hoe']

// Puerta de etapa: cada aleación pide un material de su dimensión.
const EXTRA_ALEACION = {
  'mythicmetals:hallowed_ingot': 'minecraft:netherite_scrap',
  'mythicmetals:celestium_ingot': 'minecraft:shulker_shell',
  'mythicmetals:metallurgium_ingot': 'minecraft:dragon_breath'
}

ServerEvents.recipes(event => {
  // Un solo sistema de armaduras: el de clase.
  event.remove({ output: /^mythicmetals:.*_(helmet|chestplate|leggings|boots)$/ })
  // Excepción: armadura de cobre como opción barata al empezar (pedido 2026-12-20).
  var CU = { m: '#c:copper_ingots' }
  event.shaped('mythicmetals:copper_helmet', ['mmm', 'm m'], CU).id('kp:cobre/casco')
  event.shaped('mythicmetals:copper_chestplate', ['m m', 'mmm', 'mmm'], CU).id('kp:cobre/pechera')
  event.shaped('mythicmetals:copper_leggings', ['mmm', 'm m', 'm m'], CU).id('kp:cobre/grebas')
  event.shaped('mythicmetals:copper_boots', ['m m', 'm m'], CU).id('kp:cobre/botas')

  // Dos mods usaban la misma receta y solo salía una de las dos piezas (pedido 2026-12-26).
  var METAL = { iron: 'minecraft:iron_ingot', gold: 'minecraft:gold_ingot', diamond: 'minecraft:diamond' }
  Object.keys(METAL).forEach(m => {
    var K = { X: METAL[m], n: 'minecraft:iron_nugget', '#': '#c:wood_sticks' }
    event.remove({ id: `simplyswords:${m}_sai` })
    event.shaped(`simplyswords:${m}_sai`, ['nXn', ' # '], K).id(`kp:arma/${m}_sai`)
    event.remove({ id: `simplyswords:${m}_spear` })
    event.shaped(`simplyswords:${m}_spear`, [' nX', ' #n', '#  '], K).id(`kp:arma/${m}_spear`)
  })
  event.remove({ id: 'hybrid_aquatic:diving_boots' })
  event.shaped('hybrid_aquatic:diving_boots', ['C C', 'L L'], { C: 'minecraft:copper_ingot', L: 'minecraft:leather' }).id('kp:cobre/botas_buceo')

  // Legendarias que partían de una pieza de netherite (ya no se fabrica): ahora parten del lingote.
  event.remove({ id: 'soulsweapons:chaos_helmet' })
  event.smithing('soulsweapons:chaos_helmet', 'minecraft:netherite_upgrade_smithing_template',
    'minecraft:netherite_ingot', 'soulsweapons:chaos_crown')
  event.remove({ id: 'tide:dragonfin_boots_smithing' })
  event.smithing('tide:dragonfin_boots', 'minecraft:dragon_breath', 'minecraft:netherite_ingot', 'tide:dragon_fish')

  // Herramientas de metales épicos: mejora de la de diamante en la mesa de herrería.
  Object.keys(METALES_SMITHING).forEach(metal => {
    HERRAMIENTAS.forEach(h => {
      var resultado = `mythicmetals:${metal}_${h}`
      event.remove({ output: resultado })
      event.smithing(resultado, 'minecraft:netherite_upgrade_smithing_template',
        `minecraft:diamond_${h}`, METALES_SMITHING[metal])
    })
  })

  var nuevas = []
  event.forEachRecipe({ type: 'alloy_forgery:forging' }, r => {
    var json = JSON.parse(String(r.json))
    var extra = EXTRA_ALEACION[json.output && json.output.id]
    if (!extra) return
    json.inputs.push({ item: extra })
    nuevas.push([String(r.getId()), json])
  })
  nuevas.forEach(([id, json]) => {
    event.remove({ id: id })
    event.custom(json).id(id)
  })
})

// Pegaba más que una espada de netherite con material de la primera etapa: ahora pide material de mazmorra.
ServerEvents.recipes(event => {
  event.remove({ id: 'aquamirae:poisoned_blade' })
  event.shapeless('aquamirae:poisoned_blade', ['4x aquamirae:anglers_fang', '2x minecraft:iron_ingot', 'minecraft:stick', 'kubejs:esencia_mazmorra'])
    .id('kp:arma/poisoned_blade')
})

// La daga de ébano rendía como un arma de netherite desde el principio.
ServerEvents.recipes(event => {
  event.remove({ id: 'mebahelcreaturesdraugr:ebony_dagger' })
  event.shapeless('mebahelcreaturesdraugr:weapon/ebony/ebony_dagger', ['2x mebahelcreaturesdraugr:ebony_ingot', 'minecraft:stick', 'kubejs:esencia_mazmorra'])
    .id('kp:arma/ebony_dagger')
})
