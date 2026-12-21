// Sistema de calidad (TieredZ): mete armaduras y armas de clase en las etiquetas que usa para tirar calidad.
var CAL_Armadura = Java.loadClass('net.minecraft.world.item.ArmorItem')
var CAL_Proyectil = Java.loadClass('net.minecraft.world.item.ProjectileWeaponItem')
var CAL_REG = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
var CAL_MODS = /^(wizards|paladins|rogues|archers|elemental_wizards_rpg|bards_rpg|witcher_rpg|simplyswords|soulsweapons|armory_rpgs|mythicmetals|farmersdelight|tide|bosses_of_mass_destruction):/
var CAL_HECHIZO = /(staff|wand|lute|lyre|harp|scepter|tome)/
var CAL_CUERPO = /(sword|_axe|greataxe|dagger|sickle|glaive|claymore|hammer|mace|spear|rapier|katana|scythe|halberd|cutlass|twinblade|warglaive|chakram|_sai|knife|blade|cleaver|lance|saber|bane|edge|bloodlust|mjolnir|excalibur|frostmourne|dawnbreaker|nightfall|rageblade|draupnir|galeforce|moonveil|tonitrus|skofnung|sting|kirkhammer)/
var CAL_SLOTS = { head: 'c:helmets', chest: 'c:chestplates', legs: 'c:leggings', feet: 'c:boots' }
ServerEvents.tags('item', event => {
  CAL_REG.ITEM.forEach(it => {
    var id = String(CAL_REG.ITEM.getKey(it))
    if (it instanceof CAL_Armadura) { event.add(CAL_SLOTS[String(it.getEquipmentSlot().getName())] || 'c:helmets', id); return }
    if (!CAL_MODS.test(id)) return
    var n = id.split(':')[1]
    if (/(pickaxe|shovel|_hoe|_drill|paxel)$/.test(n)) return
    if (/shield/.test(n)) event.add('c:shields', id)
    else if (/crossbow/.test(n)) event.add('c:crossbows', id)
    else if (it instanceof CAL_Proyectil || /bow/.test(n)) event.add('c:bows', id)
    else if (CAL_HECHIZO.test(n)) event.add('kp:armas_hechizo', id)
    else if (CAL_CUERPO.test(n)) event.add('c:swords', id)
  })
})

// GauntletItem no es espada: sin esto los guanteletes no tiran calidad y los puños sí (pedido 2026-12-21).
ServerEvents.tags('item', event => {
  ['iron', 'gold', 'diamond', 'netherite'].forEach(m => event.add('c:swords', 'gauntlets:' + m + '_gauntlet'))
})

// Reforjar (volver a tirar la calidad) cuesta 1 lingote de metal raro en vez de amatista.
ServerEvents.tags('item', event => {
  event.removeAll('tiered:reforge_addition')
  event.add('tiered:reforge_addition', '#kp:metal_raro')
})
