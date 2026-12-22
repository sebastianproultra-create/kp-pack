// Comparador alternativo con amatista (pedido 2026-12-21) para no depender del Nether en Tom's Simple Storage.
ServerEvents.recipes(event => {
  event.shaped('minecraft:comparator', [' T ', 'TAT', 'SSS'], {
    T: 'minecraft:redstone_torch',
    A: 'minecraft:amethyst_shard',
    S: 'minecraft:stone'
  }).id('kp:comparador_amatista')
  event.shaped('toms_storage:ts.storage_terminal', ['PCP', 'cLg', 'PCP'], {
    P: '#minecraft:planks',
    C: 'minecraft:comparator',
    c: 'minecraft:chest',
    L: 'minecraft:lantern',
    g: 'minecraft:glass'
  }).id('kp:terminal_linterna')
})
