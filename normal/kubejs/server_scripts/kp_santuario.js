// Rhino falla con const/let dentro de bloques que se repiten: todo con var.
// Santuario bajo tierra donde cae el grupo tras la intro: sala de llegada, pasillo y sala con un altar por clase.
// El altar da la raíz del árbol de clase (exclusiva); el portal del centro sube a la superficie solo con clase elegida.

;(function () {
var SkillsAPI = Java.loadClass('net.puffish.skillsmod.api.SkillsAPI')
var RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
var CAT = new RL('skill_tree_rpgs', 'class_skills')

var ALTARES = [
  ['guerrero', 'Guerrero', 'rogues:iron_double_axe', '#d0453a', [['ysh5ghgnzszqbi39', 'Guerrero']]],
  ['picaro', 'Pícaro', 'rogues:iron_dagger', '#9aa5a8', [['5qc3hkud5vtm6xaw', 'Pícaro']]],
  ['paladin', 'Paladín', 'paladins:iron_claymore', '#f1c40f', [['7fs13k83hcuhzjkk', 'Paladín']]],
  ['sacerdote', 'Sacerdote', 'paladins:acolyte_wand', '#fff6d5', [['lk37egonho34cey2', 'Sacerdote']]],
  ['mago', 'Mago', 'wizards:wand_novice', '#b06ee8', [['rinftzrm9ta3baw4', 'Arcano'], ['859rwa4j1tbw2qs7', 'Fuego'], ['apwqaumpk4dhakie', 'Escarcha']]],
  ['elemental', 'Mago elemental', 'elemental_wizards_rpg:staff_elemental', '#2fd6b4', [['8aixa7er1htsbd9a', 'Aire'], ['r7vtgvr1ujnnv2od', 'Tierra'], ['b7p70wd9hp5bh4ae', 'Agua']]],
  ['arquero', 'Arquero', 'archers:composite_longbow', '#4cc35a', [['vlk9z73h53bx2if3', 'Arquero'], ['nbd4thedgpfpztaj', 'Tirador'], ['cmrh2mlkna5uqfog', 'Cazador de la tundra'], ['5ubm74e5m5vhz773', 'Arquero de guerra']]],
  ['berserker', 'Berserker', 'berserker_rpg:iron_berserker_axe', '#e8792b', [['cqray6yfemf8au4q', 'Berserker']]],
  ['forcemaster', 'Forcemaster', 'gauntlets:iron_gauntlet', '#4ea3e8', [['5zb4m5r2slga9c7e', 'Forcemaster']]],
  ['bardo', 'Bardo', 'bards_rpg:wooden_lute', '#ec6fb0', [['vlxhkx7zsfqwqx66', 'Bardo']]],
  ['witcher', 'Witcher', 'witcher_rpg:iron_witcher_sword', '#c9ced1', [['tvtz23s3v64ynpny', 'Señales'], ['k2id91ozlf7q3tob', 'Esgrima']]]
]
// Centro de la sala de altares, relativo a la sala de llegada.
var CZ = -29

// Ángulo extra, radio y altura de la piedra imán de cada altar: irregulares a propósito.
var FORMA = [[0.12, 9.5, 1], [-0.15, 8.4, 0], [0.2, 10.2, 1], [0, 7.8, 1], [-0.1, 9.9, 0], [0.18, 8.6, 1], [-0.22, 9.4, 1], [0.05, 10.4, 0], [-0.12, 8.2, 1], [0.22, 9.1, 0], [-0.05, 10, 1]]
function posAltar(k) {
  var a = (k + 0.5) * 2 * 3.14159265 / ALTARES.length + FORMA[k][0]
  return [Math.round(FORMA[k][1] * Math.sin(a)), Math.round(-29 + FORMA[k][1] * Math.cos(a)), FORMA[k][2]]
}

function cmd(server, c) { return server.runCommandSilent('execute in minecraft:overworld run ' + c) }

var Registros = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
var BlockPos = Java.loadClass('net.minecraft.core.BlockPos')
var Altura = Java.loadClass('net.minecraft.world.level.levelgen.Heightmap$Types')
var estados = {}
function estado(id) {
  if (!estados[id]) estados[id] = Registros.BLOCK.get(new RL(id)).defaultBlockState()
  return estados[id]
}
function uno(l) { return l[Math.floor(Math.random() * l.length)] }

// Armas con filo se clavan de punta; bastones, arco, laúd y guantelete quedan plantados de pie, inclinados.
var CLAVADA = ['guerrero', 'picaro', 'paladin', 'berserker', 'witcher']
function qmul(a, b) {
  return [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
    a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]]
}
function qeje(e, ang) { var q = [0, 0, 0, Math.cos(ang / 2)]; q[e] = Math.sin(ang / 2); return q }
function qtxt(q) { return '[' + q.map(v => v.toFixed(4) + 'f').join(',') + ']' }
function clavar(server, x, h, z, item, punta) {
  var d = server.persistentData, X = d.getInt('kp_sx'), Y = d.getInt('kp_sy'), Z = d.getInt('kp_sz')
  var t = punta ? 2.2 : 1.9
  // En el display la punta del dibujo queda a 135°: +135° la apunta al suelo, -45° la para derecha.
  var giro = qeje(2, punta ? 2.356 : -0.785)
  var ladeo = qmul(qeje(1, Math.random() * 6.28), qeje(0, (Math.random() < 0.5 ? -1 : 1) * (0.15 + Math.random() * 0.2)))
  var alto = punta ? t * 0.42 : t * 0.5
  // El guantelete tiene modelo 3D: va apoyado encima de la piedra, no plantado.
  if (item == 'gauntlets:iron_gauntlet') { t = 1.1; alto = 0.3; giro = qeje(2, 0) }
  cmd(server, 'summon minecraft:item_display ' + (X + x + 0.5) + ' ' + (Y + h + 1) + ' ' + (Z + z + 0.5) + ' {Tags:["kp_santuario"],item:{id:"' + item + '",Count:1b},transformation:{left_rotation:' + qtxt(ladeo) + ',right_rotation:' + qtxt(giro) + ',translation:[0f,' + alto.toFixed(3) + 'f,0f],scale:[' + t + 'f,' + t + 'f,' + t + 'f]}}')
}

// Cueva tallada con burbujas deformadas por ruido: paredes de piedra natural, aberturas a cuevas reales abiertas.
// Solo se sella lo peligroso del borde (lava, agua, grava que caería).
function construir(server, X, Y, Z) {
  var l = server.overworld()
  var s1 = Math.random() * 10, s2 = Math.random() * 10, s3 = Math.random() * 10
  var ruido = (x, y, z) => Math.sin(x * 0.45 + s1) * Math.cos(z * 0.38 + s2) * 0.5 + Math.sin(y * 0.7 + s3 + x * 0.2) * 0.3 + (Math.random() - 0.5) * 0.25
  var pos = (x, y, z) => new BlockPos(X + x, Y + y, Z + z)
  var get = (x, y, z) => l.getBlockState(pos(x, y, z))
  var set = (x, y, z, id) => l.setBlock(pos(x, y, z), estado(id), 2)
  var put = (x, y, z, b) => cmd(server, 'setblock ' + (X + x) + ' ' + (Y + y) + ' ' + (Z + z) + ' ' + b)
  var vacio = st => st.isAir()
  var caen = ['minecraft:gravel', 'minecraft:sand', 'minecraft:red_sand'].map(id => estado(id).getBlock())
  var peligro = st => !st.getFluidState().isEmpty() || caen.some(b => st.getBlock().equals(b))
  var roca = y => Y + y < 0 ? uno(['minecraft:deepslate', 'minecraft:deepslate', 'minecraft:tuff']) : uno(['minecraft:stone', 'minecraft:stone', 'minecraft:tuff', 'minecraft:andesite'])

  function burbuja(cx, cy, cz, rx, ry, rz) {
    for (var x = Math.floor(cx - rx - 2); x <= cx + rx + 2; x++)
      for (var y = Math.floor(cy - ry - 2); y <= cy + ry + 2; y++)
        for (var z = Math.floor(cz - rz - 2); z <= cz + rz + 2; z++) {
          var dx = (x - cx) / rx, dy = (y - cy) / ry, dz = (z - cz) / rz
          var d = Math.sqrt(dx * dx + dy * dy + dz * dz) + ruido(x, y, z) * 0.2
          var st = get(x, y, z)
          if (y < 0) {
            if (d < 1.1 && (vacio(st) || peligro(st))) set(x, y, z, roca(y))
          } else if (d < 1) {
            if (!vacio(st)) set(x, y, z, 'minecraft:air')
          } else if (d < 1.35) {
            if (peligro(st)) set(x, y, z, roca(y))
            else if (!vacio(st) && y <= 2 && d < 1.12 && Math.random() < 0.3) set(x, y, z, 'minecraft:moss_block')
          }
        }
  }

  cmd(server, 'kill @e[type=!minecraft:player,x=' + (X - 18) + ',y=' + (Y - 3) + ',z=' + (Z - 46) + ',dx=36,dy=17,dz=56]')
  burbuja(0, 2, 0, 5.5, 4.5, 5.5)
  for (var t = 0; t <= 14; t++) burbuja(Math.sin(t * 0.5) * 1.5, 1.6, -4 - t, 2.4, 2.4, 2.4)
  burbuja(0, 3, CZ, 13, 7.5, 12)
  for (var k = 0; k < 4; k++) {
    var a = Math.random() * 6.28
    burbuja(Math.round(12 * Math.sin(a)), 2, CZ + Math.round(11 * Math.cos(a)), 3 + Math.random() * 2, 3, 3 + Math.random() * 2)
  }
  burbuja(-4, 1.5, 3, 2.5, 2.5, 2.5)

  // Salida a pie: pasillo detrás de los altares y túnel en espiral hasta la superficie.
  var cima = (x, z) => l.getHeight(Altura.MOTION_BLOCKING_NO_LEAVES, X + x, Z + z) - Y
  var camino = []
  for (var t = 0; t <= 9; t++) camino.push([3 + Math.sin(t) * 0.6, 1.2, CZ - 9 - t])
  var th = 0, cy = 1.2
  for (var i = 0; i < 300; i++) {
    th += 0.22; cy += 0.5
    var rr = 6 + Math.sin(th * 1.7 + s1) * 1.2, px = 3 + rr * Math.sin(th), pz = CZ - 24 + rr * Math.cos(th)
    camino.push([px, cy, pz])
    if (cy > cima(Math.round(px), Math.round(pz)) + 1.5) break
  }
  var R = 1.9, fin = camino[camino.length - 1]
  console.info('kp santuario: salida de ' + camino.length + ' tramos hasta ' + Math.round(X + fin[0]) + ' ' + Math.round(Y + fin[1]) + ' ' + Math.round(Z + fin[2]))
  // Primero los pisos de todos los tramos y después el aire: así un tramo alto no tapa al de abajo.
  camino.forEach(c => {
    var f = Math.round(c[1] - R * 0.55)
    for (var x = Math.floor(c[0] - R - 1); x <= c[0] + R + 1; x++) for (var y = f - 3; y < f; y++) for (var z = Math.floor(c[2] - R - 1); z <= c[2] + R + 1; z++) {
      var dx = x - c[0], dy = y - c[1], dz = z - c[2]
      if (Math.sqrt(dx * dx + dy * dy + dz * dz) / R < 1.3) { var st = get(x, y, z); if (vacio(st) || peligro(st)) set(x, y, z, roca(y)) }
    }
  })
  camino.forEach((c, n) => {
    var f = Math.round(c[1] - R * 0.55)
    for (var x = Math.floor(c[0] - R - 2); x <= c[0] + R + 2; x++) for (var y = f; y <= c[1] + R + 2; y++) for (var z = Math.floor(c[2] - R - 2); z <= c[2] + R + 2; z++) {
      var dx = x - c[0], dy = y - c[1], dz = z - c[2]
      var d = Math.sqrt(dx * dx + dy * dy + dz * dz) / R + ruido(x, y, z) * 0.15
      var st = get(x, y, z)
      if (d < 1) { if (!vacio(st)) set(x, y, z, 'minecraft:air') }
      else if (d < 1.35 && peligro(st)) set(x, y, z, roca(y))
    }
    var cx = Math.round(c[0]), cz = Math.round(c[2])
    if (n % 5 == 2 && vacio(get(cx, f + 2, cz))) set(cx, f + 2, cz, 'minecraft:light')
    if (n > 10 && Math.random() < 0.3 && vacio(get(cx, f, cz)) && !vacio(get(cx, f - 1, cz))) put(cx, f, cz, uno(['minecraft:cobbled_deepslate_slab', 'minecraft:stone_slab', 'minecraft:mossy_cobblestone_slab']))
    else if (n % 9 == 4 && vacio(get(cx + 1, f, cz)) && !vacio(get(cx + 1, f - 1, cz))) put(cx + 1, f, cz, 'minecraft:candle[candles=' + (1 + Math.floor(Math.random() * 3)) + ',lit=true]')
  })

  // Piso de piedra con restos sueltos de baldosas y manchas de musgo, en grupos y no parejos.
  var mancha = (x, z, o) => Math.sin(x * 0.55 + s1 + o) * Math.cos(z * 0.5 + s2 - o) + (Math.random() - 0.5) * 0.5
  for (var x = -12; x <= 12; x++) for (var z = CZ - 12; z <= CZ + 12; z++) {
    if (!vacio(get(x, 0, z)) || vacio(get(x, -1, z))) continue
    if (mancha(x, z, 0) > 0.6 && Math.random() < 0.6) set(x, -1, z, uno(['minecraft:cracked_deepslate_tiles', 'minecraft:cracked_deepslate_tiles', 'minecraft:deepslate_tiles', 'minecraft:cobbled_deepslate']))
    else if (mancha(x, z, 2) > 0.5) set(x, -1, z, 'minecraft:moss_block')
    else if (Math.random() < 0.25) set(x, -1, z, roca(-1))
  }
  var libre = (x, z) => {
    if (x * x + (z - CZ) * (z - CZ) < 12 || (Math.abs(x) < 3 && z > CZ + 7) || (Math.abs(x - 3) < 2 && z < CZ - 6)) return false
    for (var k = 0; k < ALTARES.length; k++) { var p = posAltar(k); if (Math.abs(p[0] - x) < 2 && Math.abs(p[1] - z) < 2) return false }
    for (var t = 0; t < 5; t++) if (Math.abs(x) < 2 && Math.abs(z - (CZ + 12 - t)) < 1) return false
    return true
  }
  // Montículos de roca y escombros: el piso no es plano.
  for (var i = 0; i < 70; i++) {
    var x = Math.floor(Math.random() * 25) - 12, z = CZ + Math.floor(Math.random() * 25) - 12
    if (!libre(x, z) || !vacio(get(x, 0, z)) || vacio(get(x, -1, z))) continue
    var q = Math.random()
    if (q < 0.35) { set(x, 0, z, roca(0)); if (Math.random() < 0.3 && vacio(get(x, 1, z))) set(x, 1, z, roca(1)) }
    else if (q < 0.55) put(x, 0, z, uno(['minecraft:cobbled_deepslate_slab', 'minecraft:tuff', 'minecraft:cobblestone_slab']))
    else if (q < 0.75) put(x, 0, z, 'minecraft:moss_carpet')
    else if (q < 0.85) put(x, 0, z, 'minecraft:cracked_deepslate_bricks')
    else put(x, 0, z, 'minecraft:pointed_dripstone[vertical_direction=up]')
  }

  // Columnas rotas en el borde; algunas caídas al piso.
  for (var c = 0; c < 6; c++) {
    var a = (c + 0.3 + Math.random() * 0.4) * 6.283 / 6, x = Math.round(12 * Math.sin(a)), z = CZ + Math.round(11.5 * Math.cos(a))
    if (!libre(x, z)) continue
    var alto = Math.random() < 0.15 ? 9 : 1 + Math.floor(Math.random() * 4)
    for (var y = -1; y < alto; y++) if (vacio(get(x, y, z)) || y == -1) set(x, y, z, uno(['minecraft:deepslate_bricks', 'minecraft:cracked_deepslate_bricks', 'minecraft:cracked_deepslate_bricks']))
    if (alto < 5) {
      var fx = x > 0 ? -1 : 1
      for (var j = 1; j <= 2 + Math.floor(Math.random() * 2); j++) if (vacio(get(x + fx * j, 0, z)) && libre(x + fx * j, z)) set(x + fx * j, 0, z, uno(['minecraft:cracked_deepslate_bricks', 'minecraft:deepslate_brick_slab', 'minecraft:mossy_cobblestone']))
    }
  }

  // Arcos partidos en el pasillo.
  ;[-8, -13].forEach(z => {
    var cx = Math.round(Math.sin((-4 - z) * 0.5) * 1.5)
    for (var y = 0; y <= 3; y++) [-2, 2].forEach(dx => { if (Math.random() < 0.8 || y < 2) set(cx + dx, y, z, uno(['minecraft:deepslate_bricks', 'minecraft:cracked_deepslate_bricks'])) })
    for (var dx = -1; dx <= 1; dx++) if (Math.random() < 0.5) set(cx + dx, 3, z, 'minecraft:cracked_deepslate_bricks')
  })

  // Portal roto por el que llegaron, a la espalda.
  for (var x = -2; x <= 2; x++) for (var y = 0; y <= 4; y++) {
    var borde = Math.abs(x) == 2 || y == 0 || y == 4
    if (borde && Math.random() < 0.75 - y * 0.08) set(x, y, 4, uno(['minecraft:crying_obsidian', 'minecraft:crying_obsidian', 'minecraft:obsidian']))
    else if (!borde && Math.random() < 0.35) set(x, y, 4, 'minecraft:purple_stained_glass')
  }
  set(-1, -1, 4, 'minecraft:obsidian'); set(1, -1, 4, 'minecraft:obsidian')
  for (var i = 0; i < 6; i++) {
    var x = Math.floor(Math.random() * 7) - 3, z = Math.floor(Math.random() * 4)
    if (vacio(get(x, 0, z)) && !vacio(get(x, -1, z)) && (x != 0 || z != 0)) put(x, 0, z, uno(['minecraft:crying_obsidian', 'minecraft:amethyst_cluster', 'minecraft:small_amethyst_bud']))
  }
  set(0, -1, 0, 'minecraft:crying_obsidian')

  // Enredaderas con bayas (dan luz), raíces y estalactitas desde el techo.
  for (var i = 0; i < 66; i++) {
    var x, z
    if (i < 45) { x = Math.floor(Math.random() * 27) - 13; z = CZ + Math.floor(Math.random() * 25) - 12 }
    else if (i < 58) { x = Math.floor(Math.random() * 11) - 5; z = Math.floor(Math.random() * 11) - 5 }
    else { x = Math.floor(Math.random() * 5) - 2; z = -4 - Math.floor(Math.random() * 14) }
    var y = 12
    while (y > 1 && (vacio(get(x, y, z)) || !vacio(get(x, y - 1, z)))) y--
    if (y <= 2 || !vacio(get(x, y - 1, z))) continue
    var q = Math.random()
    if (q < 0.35) {
      var largo = 1 + Math.floor(Math.random() * 4)
      for (var j = 1; j < largo && y - j > 2; j++) put(x, y - j, z, 'minecraft:cave_vines_plant[berries=' + (Math.random() < 0.35) + ']')
      put(x, y - Math.min(largo, y - 2), z, 'minecraft:cave_vines[berries=true]')
    } else if (q < 0.75) put(x, y - 1, z, 'minecraft:hanging_roots')
    else put(x, y - 1, z, 'minecraft:pointed_dripstone[vertical_direction=down]')
  }

  // Luz invisible solo donde hay aire: con luz de bloque > 0 no aparecen monstruos.
  for (var x = -12; x <= 12; x += 4) for (var z = CZ - 12; z <= CZ + 12; z += 4) if (vacio(get(x, 5, z))) set(x, 5, z, 'minecraft:light')
  for (var z = -2; z >= -18; z -= 4) if (vacio(get(0, 2, z))) set(0, 2, z, 'minecraft:light')
  ;[[-3, 3], [3, 3], [-3, -3], [3, -3]].forEach(c => { if (vacio(get(c[0], 3, c[1]))) set(c[0], 3, c[1], 'minecraft:light') })

  // Faroles en el suelo de la llegada y del pasillo, pegados a la pared.
  function farol(x, z, b) {
    var h = 0
    while (h <= 2 && !vacio(get(x, h, z))) h++
    if (h <= 2 && !vacio(get(x, h - 1, z))) put(x, h, z, b)
  }
  ;[[-4, -2], [4, -2], [-3, 3], [4, 2]].forEach(c => farol(c[0], c[1], 'minecraft:candle[candles=' + (2 + Math.floor(Math.random() * 3)) + ',lit=true]'))
  for (var z = -6; z >= -17; z -= 3) {
    var cx = Math.round(Math.sin((-4 - z) * 0.5) * 1.5), lado = z % 2 ? 1 : -1
    farol(cx + lado, z, 'minecraft:candle[candles=' + (1 + Math.floor(Math.random() * 4)) + ',lit=true]')
  }

  // Salida: una grieta en el piso por la que se filtra el portal.
  for (var x = -3; x <= 3; x++) for (var z = CZ - 3; z <= CZ + 3; z++) {
    var r = Math.sqrt(x * x + (z - CZ) * (z - CZ)) + (Math.random() - 0.5) * 1.2
    if (r > 2.6) continue
    set(x, 0, z, 'minecraft:air')
    set(x, -1, z, r < 1.2 ? 'minecraft:crying_obsidian' : uno(['minecraft:obsidian', 'minecraft:crying_obsidian', 'minecraft:cracked_polished_blackstone_bricks', 'minecraft:blackstone']))
  }
  set(0, -1, CZ, 'minecraft:crying_obsidian')
  put(0, 3, CZ, 'minecraft:light[level=13]')
  var en = (x, y, z) => (X + x + 0.5) + ' ' + (Y + y) + ' ' + (Z + z + 0.5)

  // Altares: piedra imán sobre restos distintos cada uno; el arma reposa encima, sin flotar.
  ALTARES.forEach((a, k) => {
    var p = posAltar(k), x = p[0], z = p[1], h = p[2]
    for (var dx = -1; dx <= 1; dx++) for (var dz = -1; dz <= 1; dz++) {
      if (dx || dz) {
        set(x + dx, 0, z + dz, 'minecraft:air')
        if (Math.random() < 0.5) set(x + dx, -1, z + dz, uno(['minecraft:cracked_deepslate_tiles', 'minecraft:cobbled_deepslate', 'minecraft:mossy_cobblestone', 'minecraft:moss_block']))
        else if (Math.random() < 0.25) put(x + dx, 0, z + dz, uno(['minecraft:cracked_deepslate_bricks', 'minecraft:deepslate_brick_slab', 'minecraft:cobbled_deepslate_slab', 'minecraft:moss_carpet']))
      } else set(x, -1, z, 'minecraft:cobbled_deepslate')
    }
    if (h) set(x, 0, z, uno(['minecraft:chiseled_deepslate', 'minecraft:cracked_deepslate_bricks', 'minecraft:mossy_stone_bricks']))
    set(x, h, z, 'minecraft:lodestone')
    for (var y = h + 1; y <= 3; y++) set(x, y, z, 'minecraft:air')
    put(x, 3, z, 'minecraft:light[level=11]')
    if (Math.random() < 0.6) {
      var v = [[1, 0], [-1, 0], [0, 1], [0, -1]][Math.floor(Math.random() * 4)]
      if (!vacio(get(x + v[0], -1, z + v[1])) && vacio(get(x + v[0], 0, z + v[1]))) put(x + v[0], 0, z + v[1], 'minecraft:candle[candles=' + (1 + Math.floor(Math.random() * 3)) + ',lit=true]')
    }
    clavar(server, x, h, z, a[2], CLAVADA.indexOf(a[0]) >= 0)
  })

  // Suelo firme donde aparecen.
  for (var x = -2; x <= 2; x++) for (var z = -2; z <= 2; z++) { if (vacio(get(x, -1, z))) set(x, -1, z, 'minecraft:cobbled_deepslate'); if (x || z) set(x, 0, z, 'minecraft:air') }
  set(0, -1, 0, 'minecraft:crying_obsidian')
}

global.kpSantuario = (server, X, Y, Z) => {
  var d = server.persistentData
  d.putInt('kp_sx', X); d.putInt('kp_sy', Y); d.putInt('kp_sz', Z)
  construir(server, X, Y, Z)
}

function categoria() { return SkillsAPI.getCategory(CAT).orElse(null) }
function tieneRaiz(p) {
  var cat = categoria()
  return cat != null && cat.streamUnlockedSkills(p).count() > 0
}
function titulo(server, nombre, t, color, sub) {
  server.runCommandSilent('title ' + nombre + ' subtitle {"text":"' + sub + '","color":"gray"}')
  server.runCommandSilent('title ' + nombre + ' title {"text":"' + t + '","color":"' + color + '","bold":true}')
}

function darRama(p, a, id, nombreRama) {
  var server = p.getServer(), nombre = p.username
  categoria().getSkill(id).orElse(null).unlock(p)
  titulo(server, nombre, a[1], a[3], a[4].length > 1 ? nombreRama : 'Tu camino está elegido')
  server.runCommandSilent('execute at ' + nombre + ' run playsound minecraft:block.beacon.power_select master ' + nombre + ' ~ ~ ~ 1 1')
  server.runCommandSilent('execute at ' + nombre + ' run particle minecraft:totem_of_undying ~ ~1 ~ 0.5 1 0.5 0.4 80 force')
  server.runCommandSilent('tellraw ' + nombre + ' ["",{"text":"Abre el árbol de clase con ","color":"gray"},{"keybind":"key.puffish_skills.open","color":"yellow"},{"text":". La salida es el túnel que sube detrás de los altares.","color":"gray"}]')
  if (global.kpHadaBrujula) global.kpHadaBrujula(p)
  server.runCommandSilent('tellraw @a[name=!' + nombre + '] {"text":"' + nombre + ' eligió ' + a[1] + (a[4].length > 1 ? ' (' + nombreRama + ')' : '') + '.","color":"' + a[3] + '"}')
}

function reclamar(p, k) {
  var a = ALTARES[k], nombre = p.username, d = p.persistentData
  if (tieneRaiz(p)) { p.tell(Text.gray('Ya tienes clase.')); return }
  var elegida = String(d.getString('kp_clase'))
  if (elegida && elegida != a[0]) { p.tell(Text.gray('Ya elegiste otro altar: termina de escoger tu rama en el chat.')); return }
  d.putString('kp_clase', a[0])
  if (a[4].length == 1) { darRama(p, a, a[4][0][0], a[4][0][1]); return }
  p.getServer().runCommandSilent('execute at ' + nombre + ' run playsound minecraft:block.amethyst_block.resonate master ' + nombre + ' ~ ~ ~ 1 1')
  var partes = [{ text: a[1] + ': elige tu rama  ', color: a[3], bold: true }]
  a[4].forEach(r => partes.push({ text: '[' + r[1] + '] ', color: 'yellow', clickEvent: { action: 'run_command', value: '/kpaltar ' + r[0] } }))
  p.getServer().runCommandSilent('tellraw ' + nombre + ' ' + JSON.stringify(partes))
}

BlockEvents.rightClicked('minecraft:lodestone', e => {
  if (String(e.hand) != 'MAIN_HAND') return
  var server = e.server, d = server.persistentData
  if (!d.contains('kp_sx')) return
  var b = e.block, rx = b.x - d.getInt('kp_sx'), ry = b.y - d.getInt('kp_sy'), rz = b.z - d.getInt('kp_sz')
  for (var k = 0; k < ALTARES.length; k++) {
    var p = posAltar(k)
    if (p[0] == rx && p[1] == rz && p[2] == ry) { reclamar(e.player, k); e.cancel() }
  }
})

ServerEvents.commandRegistry(event => {
  var C = event.commands, A = event.arguments
  event.register(C.literal('kpaltar').then(C.argument('rama', A.STRING.create(event)).executes(ctx => {
    var p = ctx.source.player
    if (!p || tieneRaiz(p)) return 0
    var clase = String(p.persistentData.getString('kp_clase')), id = A.STRING.getResult(ctx, 'rama')
    for (var k = 0; k < ALTARES.length; k++) {
      if (ALTARES[k][0] != clase) continue
      for (var r = 0; r < ALTARES[k][4].length; r++) if (ALTARES[k][4][r][0] == id) { darRama(p, ALTARES[k], id, ALTARES[k][4][r][1]); return 1 }
    }
    return 0
  })))
  // Op: borra la clase de un jugador conectado para que vuelva a elegir en los altares.
  event.register(C.literal('kpreclase').requires(s => s.hasPermission(2)).then(C.argument('jugador', A.STRING.create(event)).executes(ctx => {
    var server = ctx.source.server, nombre = A.STRING.getResult(ctx, 'jugador'), p = server.getPlayer(nombre)
    if (!p) { console.info('kpreclase: ' + nombre + ' no está conectado'); return 0 }
    server.runCommandSilent('puffish_skills skills reset ' + nombre + ' ' + CAT)
    p.persistentData.remove('kp_clase')
    p.tell(Text.yellow('Tu clase se reinició: vuelve a los altares del santuario para elegir otra.'))
    console.info('kpreclase: ' + nombre + ' reiniciado')
    return 1
  })))
})

PlayerEvents.tick(event => {
  var p = event.player, server = p.getServer()
  if (server.getTickCount() % 10 != 3) return
  var d = server.persistentData
  if (!d.contains('kp_sx')) return
  var cx = d.getInt('kp_sx') + 0.5, cy = d.getInt('kp_sy'), cz = d.getInt('kp_sz') + CZ + 0.5
  var dx = p.x - cx, dz = p.z - cz
  if (Math.abs(p.y - cy) > 6 || dx * dx + dz * dz > 400) return
  server.runCommandSilent('execute in minecraft:overworld run particle minecraft:reverse_portal ' + cx + ' ' + (cy + 0.3) + ' ' + cz + ' 0.6 0.1 0.6 0.02 12 force')
  var nombre = p.username, pd = p.persistentData
  if (!pd.getBoolean('kp_vio_altares')) {
    pd.putBoolean('kp_vio_altares', true)
    server.runCommandSilent('tellraw ' + nombre + ' {"text":"Once piedras antiguas, cada una guarda un camino. Toca (clic derecho) la que te llame: solo una.","color":"#c9a8ff","italic":true}')
  }
  // El nombre de la clase aparece abajo al acercarse, en vez de letreros flotando.
  for (var k = 0; k < ALTARES.length; k++) {
    var pa = posAltar(k), ax = p.x - (d.getInt('kp_sx') + pa[0] + 0.5), az = p.z - (d.getInt('kp_sz') + pa[1] + 0.5)
    if (ax * ax + az * az < 6) server.runCommandSilent('title ' + nombre + ' actionbar {"text":"' + ALTARES[k][1] + '","color":"' + ALTARES[k][3] + '","bold":true}')
  }
})
})()
