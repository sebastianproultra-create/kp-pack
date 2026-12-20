// El jefe da un cristal al azar y cada clase usa uno: en el cortapiedras se cambia 1 por 1 (normales entre sí y olvidados entre sí).
ServerEvents.recipes(event => {
  var grupos = [
    ['armory_rpgs:champion_upgrade_crystal', 'armory_rpgs:conqueror_upgrade_crystal', 'armory_rpgs:redeemer_upgrade_crystal', 'armory_rpgs:vanquisher_upgrade_crystal',
      'more_rpg_classes:warden_upgrade_crystal', 'more_rpg_classes:virtuoso_upgrade_crystal', 'more_rpg_classes:ravager_upgrade_crystal', 'more_rpg_classes:ascetic_upgrade_crystal'],
    ['armory_rpgs:champion_forgotten_upgrade_crystal', 'armory_rpgs:conqueror_forgotten_upgrade_crystal', 'armory_rpgs:redeemer_forgotten_upgrade_crystal', 'armory_rpgs:vanquisher_forgotten_upgrade_crystal']
  ]
  grupos.forEach(function (g) {
    g.forEach(function (de) {
      g.forEach(function (a) {
        if (de != a) event.stonecutting(a, de).id('kp:cambio/' + de.split(':')[1] + '_a_' + a.split(':')[1])
      })
    })
  })
})
