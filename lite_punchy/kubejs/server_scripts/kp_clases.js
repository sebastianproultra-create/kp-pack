// Rhino falla con const/let dentro de bloques que se repiten: todo con var.
// Una sola clase: la raíz elegida en el árbol de clase. Las armas de otra clase rinden mucho menos.
// Sin raíz elegida no hay castigo; las armas sin clase (vanilla, Mythic, Simply Swords sueltas) son libres.

;(function () {
var SkillsAPI = Java.loadClass('net.puffish.skillsmod.api.SkillsAPI')
var Collectors = Java.loadClass('java.util.stream.Collectors')
var RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
var Registros = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
var Modificador = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
var Operacion = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation')
var UUID = Java.loadClass('java.util.UUID')
var Slot = Java.loadClass('net.minecraft.world.entity.EquipmentSlot')
var ArmaDistancia = Java.loadClass('net.minecraft.world.item.ProjectileWeaponItem')

// Ids de las raíces: el árbol base y el de More RPG Classes usan ids distintos.
var RAIZ = {
  qr4fdarqqqm5ifoa: 'mago', m1pc5vz73nx4b28c: 'mago', akyr8k2dv9xsy70c: 'mago',
  rinftzrm9ta3baw4: 'mago', '859rwa4j1tbw2qs7': 'mago', apwqaumpk4dhakie: 'mago',
  '418rsvnd17egwkse': 'arquero', vlk9z73h53bx2if3: 'arquero', nbd4thedgpfpztaj: 'arquero',
  cmrh2mlkna5uqfog: 'arquero', '5ubm74e5m5vhz773': 'arquero',
  tdimeso8ajcwiygp: 'paladin', '7fs13k83hcuhzjkk': 'paladin',
  ov6ag9tjdhsmldil: 'sacerdote', lk37egonho34cey2: 'sacerdote',
  '63gwys64onqg00ry': 'picaro', '5qc3hkud5vtm6xaw': 'picaro',
  e5ljj7jx6pmdjatf: 'guerrero', ysh5ghgnzszqbi39: 'guerrero',
  '8aixa7er1htsbd9a': 'elemental', r7vtgvr1ujnnv2od: 'elemental', b7p70wd9hp5bh4ae: 'elemental',
  vlxhkx7zsfqwqx66: 'bardo',
  cqray6yfemf8au4q: 'berserker',
  '5zb4m5r2slga9c7e': 'forcemaster',
  tvtz23s3v64ynpny: 'witcher', k2id91ozlf7q3tob: 'witcher'
}

var NOMBRE = {
  mago: 'Mago', arquero: 'Arquero', paladin: 'Paladín', sacerdote: 'Sacerdote', picaro: 'Pícaro',
  guerrero: 'Guerrero', elemental: 'Mago elemental', bardo: 'Bardo', berserker: 'Berserker',
  forcemaster: 'Forcemaster', witcher: 'Witcher'
}

// El mod decide antes que la etiqueta (la ballesta-arpa del bardo es del bardo, no del arquero).
var POR_MOD = {
  wizards: ['mago'], elemental_wizards_rpg: ['elemental'], bards_rpg: ['bardo'],
  berserker_rpg: ['berserker'], forcemaster_rpg: ['forcemaster'], gauntlets: ['forcemaster'], mcdw: ['forcemaster'], witcher_rpg: ['witcher']
}

var POR_ETIQUETA = [
  ['#rpg_series:weapon_type/dagger', ['picaro']],
  ['#rpg_series:weapon_type/sickle', ['picaro']],
  ['#rpg_series:weapon_type/double_axe', ['guerrero', 'berserker']],
  ['#rpg_series:weapon_type/glaive', ['guerrero']],
  ['#rpg_series:weapon_type/spear', ['guerrero', 'arquero']],
  ['#rpg_series:weapon_type/claymore', ['paladin']],
  ['#rpg_series:weapon_type/hammer', ['paladin']],
  ['#rpg_series:weapon_type/mace', ['paladin']],
  ['#rpg_series:weapon_type/long_bow', ['arquero']],
  ['#rpg_series:weapon_type/short_bow', ['arquero']],
  ['#rpg_series:weapon_type/heavy_crossbow', ['arquero']],
  ['#rpg_series:weapon_type/rapid_crossbow', ['arquero']],
  ['#c:bows', ['arquero']],
  ['#rpg_series:weapon_type/healing_staff', ['sacerdote']],
  ['#rpg_series:weapon_type/healing_wand', ['sacerdote']],
  ['#rpg_series:weapon_type/damage_staff', ['mago', 'elemental']],
  ['#rpg_series:weapon_type/damage_wand', ['mago', 'elemental']],
  ['#rpg_series:weapon_type/spell_blade', ['witcher']]
]
var LIBRES = ['minecraft:bow', 'minecraft:crossbow']

var ESCUELAS = ['arcane', 'fire', 'frost', 'healing', 'holy', 'air', 'earth', 'water', 'nature',
  'lightning', 'soul', 'shadow', 'unholy', 'blood', 'generic']
var CASTIGO = [['minecraft:generic.attack_damage', -0.6], ['minecraft:generic.attack_speed', -0.3],
  ['ranged_weapon:damage', -0.6], ['ranged_weapon:haste', -0.3], ['spell_power:haste', -0.3]]
  .concat(ESCUELAS.map(e => ['spell_power:' + e, -0.6]))
var ID_CASTIGO = UUID.fromString('6b1c0d3e-4f5a-4c7b-9d2e-8a1f0c3b5e71')

var reglas = null
function clasesDelArma(stack) {
  if (stack.isEmpty()) return null
  var id = String(stack.getId())
  if (LIBRES.indexOf(id) >= 0) return null
  var porMod = POR_MOD[id.split(':')[0]]
  if (porMod) return porMod
  if (!reglas) reglas = POR_ETIQUETA.map(([t, c]) => [Ingredient.of(t), c])
  for (var i = 0; i < reglas.length; i++) if (reglas[i][0].test(stack)) return reglas[i][1]
  return null
}

var CAT_CLASE = new RL('skill_tree_rpgs', 'class_skills')
function raizDe(player) {
  var cat = SkillsAPI.getCategory(CAT_CLASE).orElse(null)
  if (!cat) return null
  var lista = cat.streamUnlockedSkills(player).collect(Collectors.toList())
  for (var i = 0; i < lista.size(); i++) {
    var id = String(lista.get(i).getId())
    if (RAIZ[id]) return id
  }
  return null
}
function claseDe(player) {
  var r = raizDe(player)
  return r ? RAIZ[r] : null
}

// El mago de agua usa cualquier bastón o varita (pedido 2026-12-27): sin castigo, y el poder del elemento más fuerte
// del bastón le cuenta también como agua (cada bastón solo da poder de su propio elemento).
var RAIZ_AGUA = 'b7p70wd9hp5bh4ae'
var ID_AGUA = UUID.fromString('a4d2f6b8-1c3e-4a5b-8f70-2e9d6c1b7a45')
var baston = null
function esBaston(stack) {
  if (stack.isEmpty()) return false
  if (!baston) baston = Ingredient.of('#kp:arma/baston')
  return baston.test(stack)
}
function poderDe(stack, escuela) {
  var attr = Registros.ATTRIBUTE.get(new RL('spell_power:' + escuela))
  var suma = 0
  if (attr) stack.getAttributeModifiers(Slot.MAINHAND).get(attr).forEach(m => { if (m.getOperation() == Operacion.ADDITION) suma += m.getAmount() })
  return suma
}
function aguaDelBaston(p) {
  var inst = p.getAttribute(Registros.ATTRIBUTE.get(new RL('spell_power:water')))
  if (!inst) return
  var arma = p.getMainHandItem(), extra = 0
  if (esBaston(arma) && raizDe(p) == RAIZ_AGUA) {
    var mejor = 0
    ESCUELAS.forEach(e => { mejor = Math.max(mejor, poderDe(arma, e)) })
    extra = Math.max(0, mejor - poderDe(arma, 'water'))
  }
  var puesto = inst.getModifier(ID_AGUA)
  if ((puesto ? puesto.getAmount() : 0) == extra) return
  if (puesto) inst.removeModifier(ID_AGUA)
  if (extra > 0) inst.addTransientModifier(new Modificador(ID_AGUA, 'kp_baston_agua', extra, Operacion.ADDITION))
}

function aplicar(player, castigar) {
  CASTIGO.forEach(([attrId, valor]) => {
    var attr = Registros.ATTRIBUTE.get(new RL(attrId))
    if (!attr) return
    var inst = player.getAttribute(attr)
    if (!inst) return
    var tiene = inst.getModifier(ID_CASTIGO) != null
    if (castigar && !tiene) inst.addTransientModifier(new Modificador(ID_CASTIGO, 'kp_arma_ajena', valor, Operacion.MULTIPLY_TOTAL))
    if (!castigar && tiene) inst.removeModifier(ID_CASTIGO)
  })
}

// En la secundaria solo cuentan armas de verdad: varios mods de clase traen también pociones, libros y materiales.
function armaSecundaria(stack) {
  if (stack.isEmpty()) return null
  if (stack.getAttributeModifiers(Slot.MAINHAND).isEmpty() && !(stack.getItem() instanceof ArmaDistancia)) return null
  return clasesDelArma(stack)
}

function tieneCastigo(player, attrId, uuid) {
  var inst = player.getAttribute(Registros.ATTRIBUTE.get(new RL(attrId)))
  return inst != null && inst.getModifier(uuid) != null
}

function revisarArma(p) {
  var agua = raizDe(p) == RAIZ_AGUA
  var manos = [agua && esBaston(p.getMainHandItem()) ? null : clasesDelArma(p.getMainHandItem()),
    agua && esBaston(p.getOffhandItem()) ? null : armaSecundaria(p.getOffhandItem())].filter(a => a)
  var ajena = null
  if (manos.length) {
    var clase = claseDe(p)
    if (clase) ajena = manos.filter(a => a.indexOf(clase) < 0)[0] || null
  }
  var antes = p.persistentData.getString('kp_arma_ajena')
  var ahora = ajena ? ajena.join(',') : ''
  // Al reaparecer o volver del End el juego borra el modificador pero conserva persistentData: hay que mirar los dos.
  if (antes === ahora && tieneCastigo(p, 'minecraft:generic.attack_damage', ID_CASTIGO) === !!ajena) return
  p.persistentData.putString('kp_arma_ajena', ahora)
  aplicar(p, !!ajena)
  if (ajena && antes !== ahora) {
    var de = ajena.map(c => NOMBRE[c]).join(' / ')
    p.setStatusMessage(Text.of(`Arma de ${de}: no es tu clase (−60 % daño, más lenta)`).red())
  }
}

PlayerEvents.tick(event => {
  if (event.player.getServer().getTickCount() % 10 == 0) { revisarArma(event.player); aguaDelBaston(event.player) }
})

PlayerEvents.loggedIn(event => {
  event.player.persistentData.putString('kp_arma_ajena', '')
  aplicar(event.player, false)
})
// Armadura de otra clase: por cada pieza −20 % armadura y dureza y −7,5 % velocidad.
var ARMADURA_MOD = { wizards: 'mago', elemental_wizards_rpg: 'elemental', bards_rpg: 'bardo', berserker_rpg: 'berserker',
  forcemaster_rpg: 'forcemaster', witcher_rpg: 'witcher', archers: 'arquero' }
var ARMADURA_SET = { paladin_armor: 'paladin', crusader_armor: 'paladin', netherite_crusader_armor: 'paladin',
  priest_robe: 'sacerdote', prior_robe: 'sacerdote', netherite_prior_robe: 'sacerdote',
  rogue_armor: 'picaro', assassin_armor: 'picaro', netherite_assassin_armor: 'picaro',
  warrior_armor: 'guerrero', berserker_armor: 'guerrero', netherite_berserker_armor: 'guerrero',
  astral_robe: 'mago', tempest_robe: 'mago', scarlet_robe: 'mago', smouldering_robe: 'mago', glacier_robe: 'mago', rimeweave_robe: 'mago',
  avatar_robe: 'sacerdote', absolution_robe: 'sacerdote', justicar_armor: 'paladin', lightbringer_armor: 'paladin',
  deathmantle_armor: 'picaro', slayer_armor: 'picaro', destroyer_armor: 'guerrero', onslaught_armor: 'guerrero',
  strider_armor: 'arquero', riftstalker_armor: 'arquero' }
// Armadura rota de inicio (kp_rota.js): <clase>_rota_<pieza>.
;['guerrero', 'paladin', 'sacerdote', 'picaro', 'arquero', 'mago', 'elemental', 'berserker', 'forcemaster', 'bardo', 'witcher'].forEach(c => { ARMADURA_SET[c + '_rota'] = c })
var SLOTS_ARMADURA = ['head', 'chest', 'legs', 'feet']
var ID_ARMADURA = UUID.fromString('3e7a9c41-2b6d-4f80-a1c5-9d4e2f7b6a13')
var CASTIGO_ARMADURA = [['minecraft:generic.armor', -0.2], ['minecraft:generic.armor_toughness', -0.2], ['minecraft:generic.movement_speed', -0.075]]

function claseArmadura(stack) {
  if (stack.isEmpty()) return null
  var id = String(stack.getId()).split(':')
  if (ARMADURA_MOD[id[0]]) return ARMADURA_MOD[id[0]]
  var set = id[1].replace(/_(head|chest|legs|feet)$/, '')
  return ARMADURA_SET[set] || null
}

function piezasAjenas(p, clase) {
  var n = 0, de = null
  SLOTS_ARMADURA.forEach(s => {
    var c = claseArmadura(p.getItemBySlot(Slot.byName(s)))
    if (c && c !== clase) { n++; de = c }
  })
  return [n, de]
}

function aplicarArmadura(player, n) {
  CASTIGO_ARMADURA.forEach(([attrId, valor]) => {
    var inst = player.getAttribute(Registros.ATTRIBUTE.get(new RL(attrId)))
    if (!inst) return
    if (inst.getModifier(ID_ARMADURA) != null) inst.removeModifier(ID_ARMADURA)
    if (n > 0) inst.addTransientModifier(new Modificador(ID_ARMADURA, 'kp_armadura_ajena', valor * n, Operacion.MULTIPLY_TOTAL))
  })
}

PlayerEvents.tick(event => {
  var p = event.player
  if (p.getServer().getTickCount() % 20 != 5) return
  var clase = claseDe(p)
  var r = clase ? piezasAjenas(p, clase) : [0, null]
  var antes = p.persistentData.getInt('kp_armadura_ajena')
  if (antes === r[0] && tieneCastigo(p, 'minecraft:generic.armor', ID_ARMADURA) === r[0] > 0) return
  p.persistentData.putInt('kp_armadura_ajena', r[0])
  aplicarArmadura(p, r[0])
  if (r[0] > antes) p.setStatusMessage(Text.of(`Armadura de ${NOMBRE[r[1]]}: no es tu clase (−${r[0] * 20} % armadura, más lento)`).red())
})

PlayerEvents.loggedIn(event => {
  event.player.persistentData.putInt('kp_armadura_ajena', 0)
  aplicarArmadura(event.player, 0)
})
// Los hechizos ignoran armadura y escudos, y las túnicas multiplican el bastón x2-x2,6: magos y elementales pegan menos (pedido 2026-12-27).
// Lo llama kp_desafio.js. Solo hechizos: ni golpes con el bastón ni flechas ni curas.
var DANO_MAGO = 0.75
var ARMADURA_MAGIA = 0.5 // parte de lo que la armadura le quitaría a un arma que también le quita a su magia
var Reglas = Java.loadClass('net.minecraft.world.damagesource.CombatRules')
global.kpMago = function (victima, fuente, golpe) {
  var a = fuente.actual
  if (!a || !a.isPlayer() || a == victima) return golpe
  // getType() dice 'player' también en los hechizos: hay que mirar el tipo registrado (minecraft: = golpe, flecha, poción).
  var tipo = fuente.typeHolder().unwrapKey().orElse(null)
  if (!tipo || String(tipo.location().getNamespace()) == 'minecraft') return golpe
  var c = claseDe(a)
  if (c != 'mago' && c != 'elemental') return golpe
  golpe *= DANO_MAGO
  var dureza = victima.getAttributeValue('minecraft:generic.armor_toughness')
  return golpe - (golpe - Reglas.getDamageAfterAbsorb(golpe, victima.getArmorValue(), dureza)) * ARMADURA_MAGIA
}
global.kpClasesDelArma = clasesDelArma
global.kpClaseDe = claseDe
global.kpRevisarArma = revisarArma
global.kpAguaDelBaston = aguaDelBaston
})()
