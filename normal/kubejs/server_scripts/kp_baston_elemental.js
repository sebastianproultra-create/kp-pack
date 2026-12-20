// El bastón elemental básico (escalón 1) pedía estrella del Nether: imposible al empezar.
ServerEvents.recipes(event => {
  event.remove({ id: 'elemental_wizards_rpg:staff_elemental' })
  event.shaped('elemental_wizards_rpg:staff_elemental', [' CA', ' BC', 'B  '], {
    A: 'minecraft:amethyst_shard', B: 'minecraft:stick', C: 'elemental_wizards_rpg:elemental_essence'
  }).id('kp:arma/elemental_wizards_rpg_staff_elemental')
})
