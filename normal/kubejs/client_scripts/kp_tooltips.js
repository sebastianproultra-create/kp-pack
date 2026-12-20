// Muestra en cada arma que rama de la pestaña "Armas" del arbol de habilidades la potencia.
// Usa las mismas etiquetas que el arbol, asi nunca se contradicen.
const TIPOS = [
  ['#rpg_series:weapon_type/dagger',     'Daga',        'Pícaro'],
  ['#rpg_series:weapon_type/sickle',     'Hoz',         'Pícaro'],
  ['#rpg_series:weapon_type/double_axe', 'Hacha doble', 'Guerrero'],
  ['#rpg_series:weapon_type/glaive',     'Guja',        'Guerrero'],
  ['#rpg_series:weapon_type/claymore',   'Mandoble',    'Paladín'],
  ['#rpg_series:weapon_type/hammer',     'Martillo',    'Paladín'],
  ['#rpg_series:weapon_type/mace',       'Maza',        'Paladín'],
  ['#rpg_series:weapon_type/spear',      'Lanza',       'Guerrero'],
  ['#berserker_rpg:berserker_axes',     'Hacha de Berserker', 'Berserker'],
  ['#witcher_rpg:witcher_swords',        'Espada de Witcher', 'Witcher'],
  ['#bards_rpg:rapiers',                 'Estoque',     'Bardo'],
  ['#bards_rpg:lutes',                   'Laúd',        'Bardo'],
  ['#bards_rpg:lyres',                   'Lira',        'Bardo'],
  ['#bards_rpg:harp_crossbows',          'Ballesta arpa', 'Bardo'],
  ['#minecraft:swords',                  'Espada',      'Guerrero'],
  ['#minecraft:axes',                    'Hacha',       'Guerrero']
]

// La rama Knuckle (mrpgc_skill_tree) exige #forcemaster_rpg:knuckles (kp_punos.js los saca de #minecraft:swords).
// Guanteletes y MCDW no están en él: solo les aplican los modificadores de Burstcrack, que lanzan por spell_assignments.
const PUNO = /^(forcemaster_rpg:.*knuckle.*|gauntlets:.*gauntlet|mcdw:gauntlet_.*)$/

ItemEvents.tooltip(event => {
  event.addAdvanced(PUNO, (item, advanced, text) => {
    const rama = item.hasTag('forcemaster_rpg:knuckles') ? ' — rama «Knuckle» del árbol de armas' : ' — rama «Knuckle»: solo las mejoras de Burstcrack'
    text.add(Text.of('⚔ Puño').gold().append(Text.of(rama).gray()))
    text.add(Text.of('  Ideal para: Forcemaster').darkGray())
  })
  TIPOS.forEach(([tag, tipo, clase]) => {
    if (tag == '#minecraft:swords') {
      event.addAdvanced(tag, (item, advanced, text) => {
        if (PUNO.test(item.id)) return
        text.add(Text.of(`⚔ ${tipo}`).gold().append(Text.of(` — rama «${tipo}» del árbol de armas`).gray()))
        text.add(Text.of(`  Ideal para: ${clase}`).darkGray())
      })
      return
    }
    event.add(tag, [
      Text.of(`⚔ ${tipo}`).gold().append(Text.of(` — rama «${tipo}» del árbol de armas`).gray()),
      Text.of(`  Ideal para: ${clase}`).darkGray()
    ])
  })
})
