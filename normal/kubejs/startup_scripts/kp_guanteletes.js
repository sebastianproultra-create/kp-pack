// Daño de los guanteletes (bono sin el 1 base, pedido 2026-12-21). GauntletItem no es espada ni herramienta: item.attackDamage de KubeJS no le llega.
;(function () {
  var Evento = Java.loadClass('net.fabricmc.fabric.api.item.v1.ModifyItemAttributeModifiersCallback')
  var Atributos = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes')
  var Modificador = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
  var Op = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation')
  var UUID = Java.loadClass('java.util.UUID').fromString('cb3f55d3-645c-4f38-a497-9c13a33db5cf')
  var DANO = { 'gauntlets:iron_gauntlet': 3, 'gauntlets:diamond_gauntlet': 4, 'gauntlets:netherite_gauntlet': 4.5 }
  // register() recibe Object: Rhino no convierte la función sola, hay que darle el método por su nombre.
  Evento.EVENT.register(new Evento({ modifyAttributeModifiers: (stack, slot, mapa) => {
    if (String(slot.getName()) != 'mainhand') return
    var d = DANO[String(stack.getId())]
    if (d === undefined) return
    // Solo se cambia el daño base: el resto de modificadores (calidad) se queda.
    var base = mapa.get(Atributos.ATTACK_DAMAGE).stream().filter(m => m.getId().equals(UUID)).findFirst()
    if (base.isPresent()) mapa.remove(Atributos.ATTACK_DAMAGE, base.get())
    mapa.put(Atributos.ATTACK_DAMAGE, new Modificador(UUID, 'Weapon modifier', d, Op.ADDITION))
  } }))
})()
