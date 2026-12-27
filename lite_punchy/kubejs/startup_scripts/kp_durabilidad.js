// Sets de tela del escalón 1: misma durabilidad que los demás del escalón (pechera 240 en vez de 160).
ItemEvents.modification(event => {
  var DUR = { head: 165, chest: 240, legs: 225, feet: 195 }
  ;['wizards:wizard_robe', 'paladins:priest_robe', 'elemental_wizards_rpg:elemental', 'bards_rpg:entertainer_garb'].forEach(set => {
    Object.keys(DUR).forEach(p => event.modify(set + '_' + p, item => { item.maxDamage = DUR[p] }))
  })
})
