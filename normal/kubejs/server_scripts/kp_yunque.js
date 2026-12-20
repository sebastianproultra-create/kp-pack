// Yunque indestructible: al cerrar el yunque, si se desgastó o se rompió, vuelve a ser un yunque nuevo con la misma orientación.
var $AnvilMenu = Java.loadClass('net.minecraft.world.inventory.AnvilMenu')
var YUNQUES = { 'minecraft:anvil': 1, 'minecraft:chipped_anvil': 1, 'minecraft:damaged_anvil': 1 }

BlockEvents.rightClicked(event => {
  var b = event.block
  if (!YUNQUES[String(b.id)]) return
  event.player.persistentData.kp_yunque = { x: b.x, y: b.y, z: b.z, dim: String(b.level.dimension), facing: String(b.properties.facing || 'north') }
})

PlayerEvents.inventoryClosed(event => {
  var p = event.player
  var d = p.persistentData.kp_yunque
  if (!d) return
  p.persistentData.remove('kp_yunque')
  if (!(event.inventoryContainer instanceof $AnvilMenu)) return
  var level = p.server.getLevel(d.dim)
  if (!level) return
  var b = level.getBlock(d.x, d.y, d.z)
  var id = String(b.id)
  if (id == 'minecraft:chipped_anvil' || id == 'minecraft:damaged_anvil' || id == 'minecraft:air') {
    b.set('minecraft:anvil', { facing: String(d.facing) })
  }
})
