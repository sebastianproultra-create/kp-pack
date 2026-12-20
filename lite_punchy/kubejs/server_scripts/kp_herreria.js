// Regla del pack: evolucionar un arma o armadura borra sus encantamientos.
// La herrería copia el NBT de la pieza base; se limpia el resultado mientras el menú está abierto.
// Solo si cambia el objeto: los adornos (trims) dejan la misma pieza y conservan todo.
;(function () {
var Herreria = Java.loadClass('net.minecraft.world.inventory.SmithingMenu')
PlayerEvents.tick(event => {
  var m = event.player.containerMenu
  if (!(m instanceof Herreria)) return
  var res = m.getSlot(3).getItem(), base = m.getSlot(1).getItem()
  if (res.isEmpty() || !res.hasTag() || !res.getTag().contains('Enchantments') || res.getItem() == base.getItem()) return
  res.removeTagKey('Enchantments')
  m.broadcastChanges()
})

// Botín de la suerte compartido: una sola tirada por jefe y un arma de cualquier clase, para el grupo.
// Así hay que repetir jefes e intercambiar para conseguir el arma que uno quiere.
var UNICAS = ['arsenal:unique_claymore_1','arsenal:unique_claymore_2','arsenal:unique_claymore_sw','arsenal:unique_dagger_1','arsenal:unique_dagger_2','arsenal:unique_dagger_sw','arsenal:unique_double_axe_1','arsenal:unique_double_axe_2','arsenal:unique_double_axe_sw','arsenal:unique_glaive_1','arsenal:unique_glaive_2','arsenal:unique_glaive_sw','arsenal:unique_hammer_1','arsenal:unique_hammer_2','arsenal:unique_hammer_sw','arsenal:unique_heavy_crossbow_1','arsenal:unique_heavy_crossbow_2','arsenal:unique_heavy_crossbow_sw','arsenal:unique_longbow_1','arsenal:unique_longbow_2','arsenal:unique_longbow_sw','arsenal:unique_longsword_sw','arsenal:unique_mace_1','arsenal:unique_mace_2','arsenal:unique_mace_sw','arsenal:unique_shield_1','arsenal:unique_shield_2','arsenal:unique_shield_sw','arsenal:unique_sickle_1','arsenal:unique_sickle_2','arsenal:unique_sickle_sw','arsenal:unique_spear_1','arsenal:unique_spear_2','arsenal:unique_spear_sw','arsenal:unique_staff_damage_1','arsenal:unique_staff_damage_2','arsenal:unique_staff_damage_3','arsenal:unique_staff_damage_4','arsenal:unique_staff_damage_5','arsenal:unique_staff_damage_6','arsenal:unique_staff_damage_sw','arsenal:unique_staff_heal_1','arsenal:unique_staff_heal_2','arsenal:unique_staff_heal_sw','bards_rpg:unique_harp_crossbow_0','bards_rpg:unique_harp_crossbow_1','bards_rpg:unique_rapier_0','bards_rpg:unique_rapier_1','berserker_rpg:unique_sword_1','elemental_wizards_rpg:unique_staff_1','witcher_rpg:aerondight_sword','witcher_rpg:azure_wrath_sword','witcher_rpg:iris_sword','witcher_rpg:reach_of_the_damned_sword','witcher_rpg:ultimatum_sword','witcher_rpg:winters_blade_sword',
  'forcemaster_rpg:unique_knuckle_0','forcemaster_rpg:unique_knuckle_1','forcemaster_rpg:ender_dragon_knuckle',
  'forcemaster_rpg:elder_guardian_knuckle','forcemaster_rpg:wither_knuckle','forcemaster_rpg:glacial_knuckle']
var JEFES = {
  'bosses_of_mass_destruction:gauntlet': 0.05, 'soulsweapons:chaos_monarch': 0.05, 'mebahelcreaturesdraugr:skeletal_dragon': 0.05,
  'soulsweapons:accursed_lord_boss': 0.05, 'mutantmonsters:mutant_enderman': 0.05,
  'bosses_of_mass_destruction:obsidilith': 0.07, 'soulsweapons:day_stalker': 0.07, 'soulsweapons:night_prowler': 0.07
}
function azar(lista) { return lista[Math.floor(Math.random() * lista.length)] }
// Jefes hito: arma del escalón que abre el hito (I -> diamante, II -> netherite, III a V -> única), de una clase al azar.
// Cae al suelo junto al jefe y se avisa a quien esté cerca.
var ESCALON = {"arquero": {"2": ["archers:diamond_spear", "archers:heavy_crossbow", "archers:royal_longbow"], "3": ["archers:netherite_heavy_crossbow", "archers:netherite_longbow", "archers:netherite_rapid_crossbow", "archers:netherite_shortbow", "archers:netherite_spear"]}, "bardo": {"2": ["bards_rpg:diamond_harp_crossbow", "bards_rpg:diamond_lute", "bards_rpg:diamond_lyre", "bards_rpg:diamond_rapier"], "3": ["bards_rpg:netherite_harp_crossbow", "bards_rpg:netherite_lute", "bards_rpg:netherite_lyre", "bards_rpg:netherite_rapier"]}, "berserker": {"2": ["berserker_rpg:diamond_berserker_axe", "rogues:diamond_double_axe"], "3": ["berserker_rpg:netherite_berserker_axe", "rogues:netherite_double_axe"]}, "elemental": {"2": ["elemental_wizards_rpg:staff_aqua", "elemental_wizards_rpg:staff_terra", "elemental_wizards_rpg:staff_wind"], "3": ["elemental_wizards_rpg:staff_netherite_aqua", "elemental_wizards_rpg:staff_netherite_terra", "elemental_wizards_rpg:staff_netherite_wind"]}, "forcemaster": {"2": ["forcemaster_rpg:diamond_knuckle", "gauntlets:diamond_gauntlet"], "3": ["forcemaster_rpg:netherite_knuckle", "gauntlets:netherite_gauntlet"]}, "guerrero": {"2": ["rogues:diamond_glaive", "simplyswords:diamond_greataxe", "simplyswords:diamond_halberd", "simplyswords:diamond_warglaive"], "3": ["rogues:netherite_glaive", "simplyswords:netherite_greataxe", "simplyswords:netherite_halberd", "simplyswords:netherite_warglaive"]}, "mago": {"2": ["wizards:staff_arcane", "wizards:staff_fire", "wizards:staff_frost"], "3": ["wizards:staff_netherite_arcane", "wizards:staff_netherite_fire", "wizards:staff_netherite_frost"]}, "paladin": {"2": ["paladins:diamond_claymore", "paladins:diamond_great_hammer", "paladins:diamond_mace"], "3": ["paladins:netherite_claymore", "paladins:netherite_great_hammer", "paladins:netherite_mace"]}, "picaro": {"2": ["rogues:diamond_dagger", "rogues:diamond_sickle", "simplyswords:diamond_sai"], "3": ["rogues:netherite_dagger", "rogues:netherite_sickle", "simplyswords:netherite_sai"]}, "sacerdote": {"2": ["paladins:diamond_holy_staff", "paladins:diamond_holy_wand"], "3": ["paladins:netherite_holy_staff", "paladins:netherite_holy_wand"]}, "witcher": {"2": ["witcher_rpg:diamond_witcher_sword"], "3": ["witcher_rpg:netherite_witcher_sword", "witcher_rpg:dark_steel_witcher_sword", "witcher_rpg:meteorite_silver_witcher_sword"]}}
var HITOS = {
  'soulsweapons:draugr_boss': [2, 0.10], 'soulsweapons:returning_knight': [3, 0.10], 'minecraft:warden': [4, 0.07],
  'minecraft:wither': [4, 0.05], 'minecraft:ender_dragon': [4, 0.07]
}
EntityEvents.death(event => {
  var h = HITOS[String(event.entity.type)]
  if (!h || Math.random() >= h[1]) return
  var e = event.entity, server = e.getServer()
  var id = h[0] == 4 ? azar(UNICAS) : azar(ESCALON[azar(Object.keys(ESCALON))][h[0]])
  var pos = Math.floor(e.x) + ' ' + Math.floor(e.y + 1) + ' ' + Math.floor(e.z)
  server.runCommandSilent('execute in ' + e.level.dimension + ' run summon minecraft:item ' + pos + ' {Item:{id:"' + id + '",Count:1b},Glowing:1b,Invulnerable:1b,Age:-32768}')
  server.players.forEach(p => {
    if (p.level != e.level || p.distanceToSqr(e) > 96 * 96) return
    server.runCommandSilent('tellraw ' + p.username + ' {"text":"¡Suerte! El jefe dejó caer un arma brillante.","color":"gold","bold":true}')
    server.runCommandSilent('execute at ' + p.username + ' run playsound minecraft:ui.toast.challenge_complete master ' + p.username + ' ~ ~ ~ 1 1.2')
  })
})

LootJS.modifiers(event => {
  Object.keys(JEFES).forEach(jefe => {
    event.addEntityLootModifier(jefe).randomChance(JEFES[jefe])
      .apply(ctx => ctx.addLoot(Item.of(azar(UNICAS))))  // sorteo en cada muerte, no al cargar
  })
  // Puño temático del jefe (además del sorteo general).
  event.addEntityLootModifier('minecraft:wither').randomChance(0.05).addLoot('forcemaster_rpg:wither_knuckle')
  event.addEntityLootModifier('minecraft:ender_dragon').randomChance(0.07).addLoot('forcemaster_rpg:ender_dragon_knuckle')
})
})()
