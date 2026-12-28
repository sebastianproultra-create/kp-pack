// Puños de jefe del Forcemaster (MCDW): escalón 4 Gauntlet y Maulers, escalón 5 Soul Fists.
// Las estadísticas van en el NBT del resultado porque MCDW no permite poner poder arcano.
// Mesa de crafteo y no herrería: la herrería reemplaza el NBT del resultado por el de la pieza base.
;(function () {
function arma(id, dano, vel, arcano, armadura, n, escalon) {
  var m = (attr, val, i) => `{AttributeName:"${attr}",Name:"kp",Amount:${val}d,Operation:0,Slot:"mainhand",UUID:[I;${n},7,7,${i}]}`
  // attack_damage y attack_speed con los UUID de vanilla para que el tooltip los muestre como daño/velocidad base.
  var mods = [
    `{AttributeName:"minecraft:generic.attack_damage",Name:"kp",Amount:${dano - 1}d,Operation:0,Slot:"mainhand",UUID:[I;-889275714,1182749523,-1366966093,-1557154513]}`,
    `{AttributeName:"minecraft:generic.attack_speed",Name:"kp",Amount:${vel}d,Operation:0,Slot:"mainhand",UUID:[I;-97321794,1065371264,-1340100269,-1648679773]}`,
    m('spell_power:arcane', arcano, 1), m('minecraft:generic.armor', armadura, 2)]
  return Item.of(id, `{kp_escalon:${escalon}b,AttributeModifiers:[${mods.join(',')}]}`)
}
function receta(event, res, base, cristal, placa, id) {
  event.shapeless(res, [base, cristal, placa]).id(id)
}
ServerEvents.recipes(event => {
  event.remove({ output: 'mcdw:gauntlet_gauntlet' })
  event.remove({ output: 'mcdw:gauntlet_maulers' })
  event.remove({ output: 'mcdw:gauntlet_soul_fists' })
  var gauntlet = arma('mcdw:gauntlet_gauntlet', 7.5, -2.4, 6, 4, 101, 4)
  var maulers = arma('mcdw:gauntlet_maulers', 6.5, -1.8, 6, 3, 102, 4)
  var soul = arma('mcdw:gauntlet_soul_fists', 8.5, -2.0, 7.5, 4, 103, 5)
  receta(event, gauntlet, 'gauntlets:netherite_gauntlet', 'kubejs:cristal_pulido_ascetic', 'kubejs:placa_epica', 'kp:arma/mcdw_gauntlet')
  receta(event, maulers, 'forcemaster_rpg:netherite_knuckle', 'kubejs:cristal_pulido_ascetic', 'kubejs:placa_epica', 'kp:arma/mcdw_maulers')
  receta(event, soul, 'mcdw:gauntlet_gauntlet', '#kp:cristal_pulido_olvidado', 'kubejs:placa_celestial', 'kp:arma/mcdw_soul_fists_1')
  receta(event, soul, 'mcdw:gauntlet_maulers', '#kp:cristal_pulido_olvidado', 'kubejs:placa_celestial', 'kp:arma/mcdw_soul_fists_2')
  // Únicas de Forcemaster en herrería (escalón 4), como las de las demás clases en kp_arsenal.js. Un cristal distinto por puño para que no choquen. Literales: guia_armas/hada.py las leen con regex.
  event.smithing('forcemaster_rpg:unique_knuckle_0', 'kubejs:cristal_pulido_champion', 'forcemaster_rpg:netherite_knuckle', 'kubejs:placa_epica').id('kp:arma/unica_forcemaster_unique_knuckle_0')
  event.smithing('forcemaster_rpg:unique_knuckle_1', 'kubejs:cristal_pulido_conqueror', 'forcemaster_rpg:netherite_knuckle', 'kubejs:placa_epica').id('kp:arma/unica_forcemaster_unique_knuckle_1')
  event.smithing('forcemaster_rpg:ender_dragon_knuckle', 'kubejs:cristal_pulido_ravager', 'forcemaster_rpg:netherite_knuckle', 'kubejs:placa_epica').id('kp:arma/unica_forcemaster_ender_dragon_knuckle')
  event.smithing('forcemaster_rpg:elder_guardian_knuckle', 'kubejs:cristal_pulido_redeemer', 'forcemaster_rpg:netherite_knuckle', 'kubejs:placa_epica').id('kp:arma/unica_forcemaster_elder_guardian_knuckle')
  event.smithing('forcemaster_rpg:wither_knuckle', 'kubejs:cristal_pulido_vanquisher', 'forcemaster_rpg:netherite_knuckle', 'kubejs:placa_epica').id('kp:arma/unica_forcemaster_wither_knuckle')
  event.smithing('forcemaster_rpg:glacial_knuckle', 'kubejs:cristal_pulido_virtuoso', 'forcemaster_rpg:netherite_knuckle', 'kubejs:placa_epica').id('kp:arma/unica_forcemaster_glacial_knuckle')
})

})()

// El árbol de armas da la rama Espada a todo #minecraft:swords y la de Hacha a #minecraft:axes, pero muchos mods meten ahí
// armas que ya tienen su propia rama (mazas, lanzas, puños, espadas de brujo...). Así sumaban dos ramas a la vez.
// Cada arma se queda solo en la rama de su tipo. Los encantamientos no dependen de estos tags (probado en kp-prueba).
var RAMAS_PROPIAS = ['forcemaster_rpg:knuckles', 'berserker_rpg:berserker_axes', 'witcher_rpg:witcher_swords',
  'bards_rpg:rapiers', 'bards_rpg:lutes', 'bards_rpg:lyres', 'bards_rpg:harp_crossbows',
  'rpg_series:weapon_type/claymore', 'rpg_series:weapon_type/hammer', 'rpg_series:weapon_type/mace',
  'rpg_series:weapon_type/glaive', 'rpg_series:weapon_type/spear', 'rpg_series:weapon_type/dagger',
  'rpg_series:weapon_type/sickle', 'rpg_series:weapon_type/double_axe', 'minecraft:axes']

function idsDe(event, tag) {
  var out = {}
  event.get(tag).getObjectIds().forEach(id => { out[String(id)] = true })
  return out
}

function limpiar(event, tag, otros) {
  var quitar = {}
  otros.forEach(t => Object.assign(quitar, idsDe(event, t)))
  var dejar = Object.keys(idsDe(event, tag)).filter(id => !quitar[id])
  event.removeAll(tag)
  dejar.forEach(id => event.add(tag, id))
}

var TIPO_REAL = {
  claymore: ['simplyswords:watcher_claymore', 'simplyswords:brimstone_claymore', 'simplyswords:twisted_blade', 'simplyswords:slumbering_lichblade',
    'simplyswords:waking_lichblade', 'simplyswords:awakened_lichblade', 'simplyswords:waxweaver', 'simplyswords:ribboncleaver', 'simplyswords:riftmane',
    'simplyswords:dawnquiver', 'simplyswords:enigma', 'simplyswords:caelestis', 'soulsweapons:darkin_blade', 'soulsweapons:nights_edge_item',
    'soulsweapons:empowered_dawnbreaker', 'soulsweapons:nightlords_sword'],
  hammer: ['simplyswords:hearthflame', 'simplyswords:soulkeeper', 'simplyswords:hiveheart', 'soulsweapons:supernova'],
  mace: ['simplyswords:frostfall', 'soulsweapons:tonitrus'],
  glaive: ['simplyswords:stormscale', 'simplyswords:ionbound_stormscale', 'simplyswords:flamewind', 'simplyswords:watching_warglaive', 'simplyswords:emberlash'],
  spear: ['simplyswords:icewhisper', 'simplyswords:arcanethyst', 'simplyswords:thunderbrand', 'simplyswords:sword_on_a_stick', 'simplyswords:wickpiercer',
    'simplyswords:gloampiercer', 'simplyswords:magispear', 'bosses_of_mass_destruction:earthdive_spear'],
  sickle: ['simplyswords:soulrender', 'simplyswords:soulstalker', 'simplyswords:decaying_relic', 'simplyswords:magiscythe'],
  double_axe: ['simplyswords:soulpyre'],
  dagger: ['simplyswords:soulstealer', 'graveyard:bone_dagger']
}

ServerEvents.tags('item', event => {
  // bards_rpg no crea el tag que pide la rama Rapier de mrpgc_skill_tree: sin esto esa rama no hacía nada.
  event.add('bards_rpg:rapiers', /^bards_rpg:.*rapier.*$/)
  // Condiciones de las Maestrías mágicas de la pestaña Armas (herramientas/maestrias.py).
  event.add('kp:arma/magia_danio', ['#rpg_series:weapon_type/damage_staff', '#rpg_series:weapon_type/damage_wand'])
  event.add('kp:arma/magia_sagrada', ['#rpg_series:weapon_type/healing_staff', '#rpg_series:weapon_type/healing_wand'])
  // El mago de agua sirve con todos (kp_clases.js).
  event.add('kp:arma/baston', ['#rpg_series:weapon_type/damage_staff', '#rpg_series:weapon_type/damage_wand', '#rpg_series:weapon_type/healing_staff', '#rpg_series:weapon_type/healing_wand'])
  // Puños rescatados (startup_scripts/kp_punos_ocultos.js): rama Knuckle y botín de únicas.
  var ocultos = ['ender_dragon_knuckle', 'elder_guardian_knuckle', 'wither_knuckle', 'glacial_knuckle'].map(p => 'forcemaster_rpg:' + p)
  event.add('forcemaster_rpg:knuckles', ocultos)
  event.add('rpg_series:loot_tier/tier_5_weapons', ocultos)
  event.add('rpg_series:loot_theme/dragon', ocultos[0])
  event.add('rpg_series:loot_theme/divine', ocultos[1])
  event.add('rpg_series:loot_theme/evil', ocultos[2])
  event.add('rpg_series:loot_theme/frosty', ocultos[3])
  // Únicas que sus mods dejan en #minecraft:swords aunque son de otro tipo (category de Better Combat);
  // las básicas de Simply Swords ya venían bien tipadas.
  Object.keys(TIPO_REAL).forEach(t => event.add('rpg_series:weapon_type/' + t, TIPO_REAL[t]))
  limpiar(event, 'minecraft:swords', RAMAS_PROPIAS)
  limpiar(event, 'skill_tree_rpgs:crossbow', ['bards_rpg:harp_crossbows'])
  limpiar(event, 'rpg_series:weapon_type/rapid_crossbow', ['bards_rpg:harp_crossbows'])
  limpiar(event, 'skill_tree_rpgs:bow', ['skill_tree_rpgs:crossbow'])
})
