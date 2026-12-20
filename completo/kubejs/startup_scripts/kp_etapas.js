// Escalera de poder del pack KP. Referencia vanilla: diamante 20 armadura / 2 dureza, netherite 20 / 3.
// attackDamage es el bono sin contar el 1 base: espada de netherite = 7 (se ve 8).
const ARMADURA = {
  // metal: [casco, pechera, pantalon, botas, dureza, empuje]   etapa
  orichalcum:   [3, 8, 6, 3, 3.0, 0.1],   // 4 Nether
  hallowed:     [3, 8, 7, 3, 3.5, 0.1],   // 4 Nether (final)
  celestium:    [3, 9, 7, 3, 3.5, 0.1],   // 5 End
  metallurgium: [4, 9, 8, 3, 4.0, 0.2]    // 5 End (final)
}
const ESPADA = { adamantite: 7, hallowed: 7.5, celestium: 8.5, metallurgium: 9.5 }
const PIEZAS = ['helmet', 'chestplate', 'leggings', 'boots']

ItemEvents.modification(event => {
  Object.keys(ARMADURA).forEach(metal => {
    const a = ARMADURA[metal]
    PIEZAS.forEach((pieza, i) => {
      event.modify(`mythicmetals:${metal}_${pieza}`, item => {
        item.armorProtection = a[i]
        item.armorToughness = a[4]
        item.armorKnockbackResistance = a[5]
      })
    })
  })
  Object.keys(ESPADA).forEach(metal => {
    event.modify(`mythicmetals:${metal}_sword`, item => { item.attackDamage = ESPADA[metal] })
  })
})
