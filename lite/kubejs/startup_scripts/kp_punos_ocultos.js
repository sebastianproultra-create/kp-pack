// Forcemaster trae arte, modelo 3D y nombre de estos puños, pero solo los registra con Loot n Explore (no lo usamos).
// Stats copiados de sus únicas (unique_knuckle_*): 7 daño, 5.5 arcano, 3 armadura. Hechizos en data/forcemaster_rpg/spell_assignments.
global.PUNOS_OCULTOS = ['ender_dragon_knuckle', 'elder_guardian_knuckle', 'wither_knuckle', 'glacial_knuckle']

StartupEvents.registry('item', event => {
  global.PUNOS_OCULTOS.forEach(p => {
    event.create('forcemaster_rpg:' + p, 'sword')
      .tier('netherite')
      .attackDamageBaseline(3)
      .speedBaseline(-2.2)
      .rarity('epic')
      .texture('forcemaster_rpg:item/' + p + '_inventory')
      .modifyAttribute('spell_power:arcane', 'kp_puno_oculto_arcano', 5.5, 'addition')
      .modifyAttribute('minecraft:generic.armor', 'kp_puno_oculto_armadura', 3, 'addition')
  })
})

// El mod pinta en la mano forcemaster_rpg:<id>_model#inventory, pero solo carga ese modelo para sus propios KnuckleItem.
if (Platform.isClientEnvironment()) (function () {
  var Modelo = Java.loadClass('net.minecraft.client.resources.model.ModelResourceLocation')
  var lista = new (Java.loadClass('java.util.ArrayList'))()
  global.PUNOS_OCULTOS.forEach(p => lista.add(new Modelo('forcemaster_rpg', p + '_model', 'inventory')))
  Java.loadClass('net.spell_engine.api.render.CustomModels').registerModelIds(lista)
})()
