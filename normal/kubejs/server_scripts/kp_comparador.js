// Comparador alternativo con amatista (pedido 2026-12-21) para no depender del Nether en Tom's Simple Storage.
ServerEvents.recipes(event => {
  event.shaped('minecraft:comparator', [' T ', 'TAT', 'SSS'], {
    T: 'minecraft:redstone_torch',
    A: 'minecraft:amethyst_shard',
    S: 'minecraft:stone'
  }).id('kp:comparador_amatista')
})
