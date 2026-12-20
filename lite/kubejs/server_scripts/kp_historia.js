// Intro y final: cada jugador espera en una sala, un op escribe /kpintro, todos ven el video y caen juntos en el santuario (kp_santuario.js).
// Al completar el camino (kp_jefes.js) vuelven un rato a su cuarto. /kpfinal repite el final.
;(function () {
  // Cuartos en el cielo sobre el punto de aparicion (~ = aparicion): lejos generaria terreno nuevo y agota la memoria.
  var PASO = 16, ALTO = 280
  function junto(d) { return d ? "~" + d : "~" }
  function buscar(server, nombre) {
    var r = null
    server.players.forEach(p => { if (p.username == nombre) r = p })
    return r
  }
  function en(server, ticks, nombre, fn) {
    server.scheduleInTicks(ticks, () => { var p = buscar(server, nombre); if (p) fn(p) })
  }
  function cmd(server, c) { return server.runCommandSilent(c) }
  function mundo(server, c) { return cmd(server, 'execute in minecraft:overworld run ' + c) }

  // Ciudad de noche frente a las ventanas. Solo existe durante las escenas: desde abajo se veria flotando.
  function caja(server, x1, y1, z1, x2, y2, z2, b) {
    mundo(server, 'fill ' + junto(x1) + ' ' + y1 + ' ' + junto(z1) + ' ' + junto(x2) + ' ' + y2 + ' ' + junto(z2) + ' ' + b)
  }
  function azar(a, b) { return a + Math.floor(Math.random() * (b - a + 1)) }
  function anchoCiudad(server) { return Math.max(1, server.persistentData.getInt('kp_cuartos')) * PASO + 40 }
  // La casa de todos, en el pantano: los cuartos son el segundo piso. SUELO es la altura del suelo.
  var SUELO = 275
  function uno(l) { return l[azar(0, l.length - 1)] }

  // Ventana de 2x2 en el muro del plano z, con marco de madera.
  function ventana(server, x, y, z) {
    caja(server, x, y, z, x + 1, y + 1, z, 'minecraft:ochre_froglight')
    caja(server, x, y, z - 1, x + 1, y + 1, z - 1, 'minecraft:orange_stained_glass_pane[east=true,west=true]')
    caja(server, x - 1, y - 1, z - 1, x + 2, y - 1, z - 1, 'minecraft:spruce_stairs[facing=south,half=top]')
    caja(server, x - 1, y + 2, z - 1, x + 2, y + 2, z - 1, 'minecraft:spruce_slab[type=top]')
  }

  function arbol(server, x, z, alto) {
    var y = SUELO + 1, tipo = uno(['oak', 'dark_oak', 'mangrove']), hoja = 'minecraft:' + tipo + '_leaves[persistent=true]'
    caja(server, x - 3, y + alto - 2, z - 2, x + 3, y + alto - 1, z + 2, hoja)
    caja(server, x - 2, y + alto - 2, z - 3, x + 2, y + alto - 1, z + 3, hoja)
    caja(server, x - 2, y + alto, z - 2, x + 2, y + alto, z + 2, hoja)
    caja(server, x - 1, y + alto + 1, z - 1, x + 1, y + alto + 1, z + 1, hoja)
    caja(server, x, y, z, x, y + alto - 1, z, 'minecraft:' + tipo + '_log')
  }

  var TEJA = 'minecraft:oxidized_cut_copper'

  function casona(server, cuartos) {
    var x1 = -7, x2 = (cuartos - 1) * PASO + 7
    var c = (a, b, c1, d, e, f, bloque) => caja(server, a, b, c1, d, e, f, 'minecraft:' + bloque)
    // Planta baja de piedra, con postes y una repisa de madera.
    c(x1 + 1, SUELO + 1, -4, x2 - 1, 279, 4, 'stone_bricks')
    c(x1, SUELO + 1, -5, x2, SUELO + 1, -5, 'mossy_cobblestone')
    for (var p = x1 + 1; p <= x2 - 1; p += 6) c(p, SUELO + 1, -5, p, 278, -5, 'stripped_spruce_log')
    for (var v = x1 + 3; v <= x2 - 4; v += 6) ventana(server, v, 277, -4)
    c(x1, 279, -5, x2, 279, -5, 'dark_oak_slab[type=top]')
    // Piso de los cuartos: madera y vigas entre uno y otro.
    for (var n = 0; n <= cuartos; n++) {
      var medio = n * PASO - 8
      var a = Math.max(x1 + 1, medio - 2), b = Math.min(x2 - 1, medio + 2)
      c(a, 280, -4, b, 285, 4, 'spruce_planks')
      if (n > 0 && n < cuartos) ventana(server, medio - 1, 282, -4)
      c(a, 280, -5, a, 285, -5, 'dark_oak_log'); c(b, 280, -5, b, 285, -5, 'dark_oak_log')
    }
    c(x1, 280, -5, x2, 280, -5, 'dark_oak_slab[type=top]')
    c(x1, 285, -5, x2, 285, -5, 'dark_oak_slab[type=top]')
    // Techo grande a dos aguas.
    for (var i = 0; i <= 6; i++) {
      c(x1 - 1, 286 + i, -6 + i, x2 + 1, 286 + i, -6 + i, 'oxidized_cut_copper_stairs[facing=south]')
      c(x1 - 1, 286 + i, 6 - i, x2 + 1, 286 + i, 6 - i, 'oxidized_cut_copper_stairs[facing=north]')
      if (i < 5) { c(x1, 286 + i, -5 + i, x1, 286 + i, 5 - i, 'spruce_planks'); c(x2, 286 + i, -5 + i, x2, 286 + i, 5 - i, 'spruce_planks') }
    }
    c(x1 - 2, 293, 0, x2 + 2, 293, 0, 'oxidized_cut_copper_slab')
    ;[x1 - 2, x2 + 2].forEach(e => { c(e, 294, 0, e, 294, 0, 'dark_oak_stairs[facing=' + (e < 0 ? 'east' : 'west') + ']'); c(e, 286, -7, e, 286, -7, 'dark_oak_slab[type=top]') })
    // Un frontón sobre cada cuarto, con su ventanita.
    for (var k = 0; k < cuartos; k++) {
      var m = k * PASO
      for (var j = 0; j <= 5; j++) {
        if (j < 5) c(m - 5 + j, 286 + j, -6, m + 5 - j, 286 + j, -6, 'spruce_planks')
        c(m - 6 + j, 286 + j, -7, m - 6 + j, 286 + j, -2, 'oxidized_cut_copper_stairs[facing=east]')
        c(m + 6 - j, 286 + j, -7, m + 6 - j, 286 + j, -2, 'oxidized_cut_copper_stairs[facing=west]')
      }
      c(m, 292, -7, m, 292, -2, 'oxidized_cut_copper_slab')
      c(m, 293, -7, m, 294, -7, 'dark_oak_fence')
      c(m - 1, 287, -7, m + 1, 289, -7, 'ochre_froglight')
      c(m - 1, 287, -8, m + 1, 289, -8, 'glass_pane[east=true,west=true]')
      c(m, 287, -8, m, 289, -8, 'dark_oak_fence')
      c(m - 2, 286, -8, m + 2, 286, -7, 'dark_oak_slab[type=top]')
      c(m - 4, 279, -7, m - 4, 279, -7, 'lantern'); c(m + 4, 279, -7, m + 4, 279, -7, 'lantern')
      c(m - 4, 279, -6, m + 4, 279, -6, 'spruce_slab[type=top]')
    }
    // Torre de la chimenea y veleta.
    var t = x2 - 4
    c(t, 286, 1, t + 1, 298, 2, 'cobblestone'); c(t - 1, 299, 0, t + 2, 299, 3, 'stone_brick_slab')
    c(t, 299, 1, t + 1, 299, 2, 'campfire'); c(x1 + 4, 294, 0, x1 + 4, 297, 0, 'lightning_rod')
    // Entrada con escalón y puerta.
    var puerta = Math.floor((x1 + x2) / 2 / PASO) * PASO + 8
    if (cuartos == 1) puerta = 0
    c(puerta - 1, SUELO + 1, -5, puerta + 1, SUELO + 3, -5, 'dark_oak_planks')
    c(puerta - 2, SUELO + 4, -7, puerta + 2, SUELO + 4, -5, 'oxidized_cut_copper_slab[type=top]')
    c(puerta - 1, SUELO + 1, -6, puerta + 1, SUELO + 1, -6, 'stone_brick_stairs[facing=south]')
  }

  function ciudad(server) {
    var fin = anchoCiudad(server), cuartos = Math.max(1, server.persistentData.getInt('kp_cuartos'))
    if (server.persistentData.getBoolean('kp_ciudad') && server.persistentData.getInt('kp_casa') >= cuartos) return
    server.persistentData.putBoolean('kp_ciudad', true)
    server.persistentData.putInt('kp_casa', cuartos)
    for (var x0 = -40; x0 <= fin + 12; x0 += 12) caja(server, x0, SUELO, -44, x0 + 11, SUELO, 6, 'minecraft:grass_block')
    // Charcas del pantano, con nenúfares.
    for (var w = -34; w < fin; w += 14) {
      var wz = -22 + azar(-5, 3)
      caja(server, w + 2, SUELO, wz, w + 5, SUELO, wz, 'minecraft:water')
      caja(server, w, SUELO, wz + 1, w + 6, SUELO, wz + 2, 'minecraft:water')
      caja(server, w + 1, SUELO, wz + 3, w + 8, SUELO, wz + 4, 'minecraft:water')
      caja(server, w + 3, SUELO, wz + 5, w + 6, SUELO, wz + 5, 'minecraft:water')
      caja(server, w + 2, SUELO + 1, wz + 2, w + 2, SUELO + 1, wz + 2, 'minecraft:lily_pad')
      caja(server, w + 4, SUELO + 1, wz + 4, w + 4, SUELO + 1, wz + 4, 'minecraft:lily_pad')
    }
    for (var h = -36; h < fin + 8; h += 3) {
      caja(server, h, SUELO + 1, -9 - azar(0, 3), h, SUELO + 1, -9 - azar(0, 3), 'minecraft:' + uno(['fern', 'red_mushroom', 'brown_mushroom', 'blue_orchid', 'grass', 'grass']))
    }
    casona(server, cuartos)
    // Camino, faroles y árboles; el frente queda despejado para la cámara.
    for (var f1 = -12; f1 < fin; f1 += 9) {
      caja(server, f1, SUELO + 1, -10, f1, SUELO + 3, -10, 'minecraft:spruce_fence')
      caja(server, f1, SUELO + 4, -10, f1, SUELO + 4, -10, 'minecraft:lantern')
    }
    var der = (cuartos - 1) * PASO + 16
    ;[[-16, -6], [-22, -17], [-32, -10], [der, -5], [der + 6, -18], [der + 14, -9]].forEach(a => arbol(server, a[0], a[1], azar(6, 10)))
    for (var x3 = -38; x3 < fin + 10; x3 += 7) arbol(server, x3 + azar(-2, 2), -39 + azar(-2, 2), azar(7, 13))
  }

  function quitarCiudad(server) {
    if (!server.persistentData.getBoolean('kp_ciudad')) return
    server.persistentData.putBoolean('kp_ciudad', false)
    var fin = anchoCiudad(server)
    for (var x = -40; x <= fin + 12; x += 12) {
      caja(server, x, 256, -44, x + 11, 318, -24, 'minecraft:air')
      caja(server, x, 256, -23, x + 11, 318, -5, 'minecraft:air')
      caja(server, x, 256, -4, x + 11, 279, 6, 'minecraft:air')
      caja(server, x, 286, -4, x + 11, 300, 6, 'minecraft:air')
    }
    for (var x3 = -24; x3 < fin; x3 += 20) caja(server, x3, 262, -4, x3 + 19, 290, -4, 'minecraft:air')
  }

  // Cada quien tiene su cuarto; solo coinciden el escritorio y la silla (la cámara los encuadra).
  function estilo(nombre) {
    var n = String(nombre || '').toLowerCase()
    return n.indexOf('hazel') == 0 ? 'hazel' : n.indexOf('karol') == 0 ? 'karol' : 'furia'
  }

  // La pared del escritorio; se rehace también al cerrar el portal.
  function pared(server, x, cual) {
    var f = (x1, y1, x2, y2, b) => caja(server, x + x1, ALTO + y1, -4, x + x2, ALTO + y2, -4, 'minecraft:' + b)
    var vidrio = (x1, x2, color) => f(x1, 2, x2, 4, color + 'glass_pane[east=true,west=true]')
    var muro = cual == 'hazel' ? 'deepslate_bricks' : cual == 'karol' ? 'pink_terracotta' : 'black_concrete'
    f(-4, 1, 4, 4, muro)
    if (cual == 'hazel') { vidrio(-4, -3, 'purple_stained_'); vidrio(-1, 1, 'purple_stained_'); vidrio(3, 4, 'purple_stained_') }
    else if (cual == 'karol') { vidrio(-4, 4, 'pink_stained_'); f(-2, 2, -2, 4, 'cherry_planks'); f(2, 2, 2, 4, 'cherry_planks') }
    else vidrio(-4, 4, '')
  }

  function construir(server, x, nombre) {
    var f = (dx1, dy1, dz1, dx2, dy2, dz2, b) => caja(server, x + dx1, ALTO + dy1, dz1, x + dx2, ALTO + dy2, dz2, 'minecraft:' + b)
    var s = (dx, dy, dz, b) => mundo(server, 'setblock ' + junto(x + dx) + ' ' + (ALTO + dy) + ' ' + junto(dz) + ' ' + (b.indexOf(':') < 0 || b.indexOf('[') < b.indexOf(':') && b.indexOf('[') >= 0 ? 'minecraft:' + b : b))
    var m = (dx, dy, dz, b, estado) => mundo(server, 'setblock ' + junto(x + dx) + ' ' + (ALTO + dy) + ' ' + junto(dz) + ' refurbished_furniture:' + b + '[' + estado + ']')
    var poster = (dx, dy, dz, cara, arte) => mundo(server, 'summon minecraft:painting ' + junto(x + dx) + ' ' + (ALTO + dy) + ' ' + junto(dz) + ' {facing:' + cara + 'b,variant:"minecraft:' + arte + '"}')
    var escritorio = madera => {
      m(-2, 1, -3, madera + '_desk', 'facing=south,left=false,right=true')
      m(2, 1, -3, madera + '_desk', 'facing=south,left=true,right=false')
      ;[-1, 0, 1].forEach(dx => m(dx, 1, -3, madera + '_desk', 'facing=south,left=true,right=true'))
      m(0, 2, -3, 'computer', 'facing=north,powered=true')
      m(0, 1, -2, madera + '_chair', 'facing=south')
    }
    var cama = (dx, color) => { s(dx, 1, 1, color + '_bed[facing=south,part=foot]'); s(dx, 1, 2, color + '_bed[facing=south,part=head]') }
    mundo(server, 'execute positioned ' + junto(x) + ' ' + (ALTO + 2) + ' ~ run kill @e[type=minecraft:painting,distance=..9]')
    var cual = estilo(nombre)
    server.persistentData.putString('kp_estilo_' + x, cual)
    var casco = (muro, piso, techo) => {
      f(-5, 0, -4, 5, 5, 4, muro + ' hollow')
      f(-4, 0, -3, 4, 0, 3, piso); f(-4, 5, -3, 4, 5, 3, techo)
      f(-4, 1, -3, 4, 4, 3, 'air')
      f(-1, 2, -4, 1, 3, -4, 'white_concrete')
    }
    var vidrio = (x1, y1, x2, y2, color) => f(x1, y1, -4, x2, y2, -4, color + 'glass_pane[east=true,west=true]')

    if (cual == 'furia') {
      // Guarida gamer: ventanal panorámico, tele grande con sofá y luces frías.
      casco('black_concrete', 'spruce_planks', 'black_concrete')
      pared(server, x, cual)
      escritorio('dark_oak')
      m(-2, 2, -3, 'cyan_lamp', 'powered=true'); s(2, 2, -3, 'potted_cactus')
      f(3, 1, -3, 3, 3, -3, 'sea_lantern'); f(3, 1, -2, 3, 3, -2, 'iron_trapdoor[facing=south,open=true]')
      // Pared del fondo: un cuadro enorme entre tubos de luz.
      f(-3, 1, 3, -3, 4, 3, 'end_rod'); f(3, 1, 3, 3, 4, 3, 'end_rod')
      poster(0, 2, 3, 2, 'burning_skull')
      ;[-2, -1, 0].forEach(dx => m(dx, 1, 1, 'black_sofa', 'facing=south'))
      f(-4, 1, -1, -4, 1, 1, 'note_block'); s(-4, 2, -1, 'jukebox'); s(-4, 2, 1, 'target')
      cama(4, 'blue')
      f(-4, 4, -2, -4, 4, 2, 'end_rod[facing=east]'); f(4, 4, -2, 4, 4, 2, 'end_rod[facing=west]')
      f(-2, 1, -1, 2, 1, 0, 'cyan_carpet')
      poster(-4, 3, 0, 3, 'wanderer'); poster(4, 2, -1, 1, 'fighters')
    } else if (cual == 'hazel') {
      // Biblioteca de bruja: ventanas altas y angostas, libros hasta el techo y velas.
      casco('deepslate_bricks', 'dark_oak_planks', 'dark_oak_planks')
      pared(server, x, cual)
      escritorio('crimson')
      s(-2, 2, -3, 'candle[candles=4,lit=true]'); s(2, 2, -3, 'skeleton_skull[rotation=8]'); s(1, 2, -3, 'candle[candles=2,lit=true]')
      f(-4, 1, 3, 4, 4, 3, 'bookshelf'); f(-4, 1, -1, -4, 4, 2, 'bookshelf'); f(4, 1, 0, 4, 4, 2, 'bookshelf')
      f(-1, 1, 3, 1, 3, 3, 'air'); f(-1, 1, 4, 1, 3, 4, 'blackstone')
      s(0, 1, 3, 'soul_campfire'); f(-1, 3, 3, 1, 3, 3, 'deepslate_tile_slab[type=top]')
      ;[-1, 0, 1].forEach(dx => s(dx, 4, 3, 'purple_candle[candles=3,lit=true]'))
      s(-2, 2, 3, 'amethyst_cluster[facing=north]'); s(2, 3, 3, 'wither_skeleton_skull[rotation=0]')
      s(-3, 1, 1, 'enchanting_table'); s(-3, 1, 2, 'cauldron'); s(3, 1, 2, 'brewing_stand')
      s(3, 1, 1, 'lectern[facing=west]')
      cama(3, 'purple')
      f(-2, 1, -1, 2, 1, 2, 'purple_carpet'); f(-1, 1, 0, 1, 1, 1, 'black_carpet')
      ;[-3, 3].forEach(dx => { s(dx, 4, -2, 'soul_lantern[hanging=true]'); s(dx, 4, 1, 'cobweb') })
    } else {
      // Cuarto de cerezo: ventana con parteluces, árbol adentro, cama con dosel y flores.
      casco('pink_terracotta', 'cherry_planks', 'white_concrete')
      pared(server, x, cual)
      escritorio('cherry')
      m(-2, 2, -3, 'pink_lamp', 'powered=true'); s(2, 2, -3, 'potted_pink_tulip'); s(1, 2, -3, 'potted_red_tulip')
      // Árbol de cerezo en el rincón y ramas por el techo.
      f(-4, 1, 3, -4, 3, 3, 'cherry_log'); f(-4, 3, 0, -2, 4, 3, 'cherry_leaves[persistent=true]')
      f(-3, 3, 1, -3, 3, 2, 'air'); f(-1, 4, 2, 1, 4, 3, 'cherry_leaves[persistent=true]')
      // Cama con dosel en la pared del fondo.
      ;[1, 2].forEach(dx => { s(dx, 1, 2, 'pink_bed[facing=south,part=foot]'); s(dx, 1, 3, 'pink_bed[facing=south,part=head]') })
      ;[0, 3].forEach(dx => { f(dx, 1, 1, dx, 3, 1, 'cherry_fence'); f(dx, 1, 3, dx, 3, 3, 'cherry_fence') })
      f(0, 4, 1, 3, 4, 3, 'pink_wool'); s(1, 3, 2, 'lantern[hanging=true]')
      ;[-2, -1].forEach(dx => m(dx, 1, 3, 'cherry_drawer', 'facing=north'))
      s(-2, 2, 3, 'potted_allium'); s(-1, 2, 3, 'cake')
      m(4, 1, 0, 'pink_sofa', 'facing=west'); m(4, 1, -1, 'pink_sofa', 'facing=west')
      f(-4, 1, -2, -2, 1, 1, 'pink_petals[flower_amount=4]')
      f(-1, 1, -1, 2, 1, 0, 'white_carpet'); s(4, 1, 2, 'flowering_azalea')
      poster(-4, 2, -1, 3, 'sunset'); poster(4, 2, 1, 1, 'bouquet')
    }
    // Al rehacer el cuarto quedan objetos sueltos en el piso.
    mundo(server, 'execute positioned ' + junto(x) + ' ' + (ALTO + 2) + ' ~ run kill @e[type=minecraft:item,distance=..7]')
  }

  function alCuarto(server, p, luego) {
    var nombre = p.username
    var n = p.persistentData.getInt('kp_cuarto')
    if (!n) {
      n = server.persistentData.getInt('kp_cuartos') + 1
      server.persistentData.putInt('kp_cuartos', n)
      p.persistentData.putInt('kp_cuarto', n)
    }
    var x = (n - 1) * PASO
    var zona = junto(x - 6) + ' ~-4 ' + junto(x + 6) + ' ~4'
    var urbe = junto(-40) + ' ~-44 ' + junto(anchoCiudad(server) + 12) + ' ~6'
    mundo(server, 'forceload add ' + urbe)
    cmd(server, 'time set 12300')
    mundo(server, 'forceload add ' + zona)
    en(server, 40, nombre, q => {
      ciudad(server)
      construir(server, x, nombre)
      q.persistentData.putBoolean('kp_en_cuarto', true)
      cmd(server, 'execute in minecraft:overworld run tp ' + nombre + ' ' + junto(x + 0.5) + ' ' + (ALTO + 1) + ' ~-0.5 180 15')
      pantalla(server, x, 'juego')
      en(server, 40, nombre, r => {
        mundo(server, 'forceload remove ' + zona)
        mundo(server, 'forceload remove ' + urbe)
        if (luego) luego(r)
      })
    })
  }

  // Cámara: cada punto es [ms, x, y, z, miraX, miraY, miraZ]; el cliente lo interpola.
  function filmar(p, puntos) {
    var k = puntos.map(c => c.join(',')).join(';')
    p.sendData('kp_cine', { k: k })
  }

  // Todo lo del cuarto se escribe relativo al jugador sentado: está en el centro de su silla.
  function aqui(server, nombre, c) { cmd(server, 'execute at ' + nombre + ' run ' + c) }
  function sonido(server, nombre, s, tono) { aqui(server, nombre, 'playsound ' + s + ' master ' + nombre + ' ~ ~ ~ 1 ' + (tono || 1)) }

  // La pantalla del mueble es negra: la imagen se pinta encima con block_display, en pixeles de 1/16.
  var IMAGENES = {
    juego: [['light_blue_concrete', 2, 6, 12, 5, 0], ['lime_concrete', 2, 5, 12, 1, 0], ['brown_concrete', 2, 3, 12, 2, 0],
      ['yellow_concrete', 11, 9, 2, 1, 1], ['oak_log', 4, 6, 1, 2, 1], ['oak_leaves', 3, 8, 3, 2, 1], ['red_concrete', 8, 6, 1, 2, 1]],
    blanca: [['white_concrete', 2, 3, 12, 8, 0]],
    portal: [['purple_concrete', 2, 3, 12, 8, 0], ['magenta_concrete', 4, 4, 8, 6, 1], ['pink_concrete', 6, 6, 4, 2, 2]],
    negra: []
  }
  function imagen(server, x, estado) {
    var pos = junto(x) + ' ' + (ALTO + 2) + ' ' + junto(-3)
    mundo(server, 'execute positioned ' + pos + ' run kill @e[type=minecraft:block_display,tag=kp_pant,distance=..2]')
    IMAGENES[estado].forEach(r => mundo(server, 'summon minecraft:block_display ' + pos + ' {Tags:["kp_pant"],brightness:{sky:10,block:11},block_state:{Name:"minecraft:' + r[0] + '"},transformation:{left_rotation:[0f,0f,0f,1f],right_rotation:[0f,0f,0f,1f],translation:[' + (r[1] / 16) + 'f,' + (r[2] / 16) + 'f,' + ((10 + r[5] * 0.05) / 16) + 'f],scale:[' + (r[3] / 16) + 'f,' + (r[4] / 16) + 'f,0.005f]}}'))
  }

  function pantalla(server, x, estado) {
    var f = (dx1, dy1, dx2, dy2, b) => caja(server, x + dx1, ALTO + dy1, -4, x + dx2, ALTO + dy2, -4, b)
    mundo(server, 'setblock ' + junto(x) + ' ' + (ALTO + 2) + ' ~-3 refurbished_furniture:computer[facing=north,powered=' + (estado != 'negra') + ']')
    imagen(server, x, estado)
    if (estado == 'portal') {
      f(-2, 1, 2, 4, 'minecraft:obsidian')
      f(-1, 2, 1, 3, 'minecraft:nether_portal[axis=x]')
      return
    }
    pared(server, x, String(server.persistentData.getString('kp_estilo_' + x)))
  }
  function luz(server, x, si) { mundo(server, 'setblock ' + junto(x) + ' ' + (ALTO + 5) + ' ~ ' + (si ? 'minecraft:sea_lantern' : 'minecraft:oak_planks')) }
  function particulas(server, nombre, veces) {
    aqui(server, nombre, 'particle minecraft:reverse_portal ~ ~1.3 ~-1.3 0.5 0.3 0.1 0.6 ' + veces + ' force')
    aqui(server, nombre, 'particle minecraft:witch ~ ~1.3 ~-1.3 0.6 0.4 0.1 0 ' + Math.ceil(veces / 8) + ' force')
  }

  function alguienEnCuarto(server) {
    var si = false
    server.players.forEach(p => { if (p.persistentData.getBoolean('kp_en_cuarto')) si = true })
    return si
  }
  function alSitio(server, nombre, x) { mundo(server, 'tp ' + nombre + ' ' + junto(x + 0.5) + ' ' + (ALTO + 1) + ' ~-0.5 180 15') }
  function sentar(server, nombre) {
    cmd(server, 'execute at ' + nombre + ' run summon minecraft:armor_stand ~ ' + (ALTO + 1.3) + ' ~-1 {Marker:1b,Invisible:1b,NoGravity:1b,Rotation:[180f,0f],Tags:["kp_silla","kp_silla_' + nombre + '"]}')
    aqui(server, nombre, 'tp ' + nombre + ' ~ ~ ~ 180 20')
    cmd(server, 'ride ' + nombre + ' mount @e[tag=kp_silla_' + nombre + ',limit=1]')
  }
  function parar(server, nombre) {
    cmd(server, 'ride ' + nombre + ' dismount')
    cmd(server, 'kill @e[tag=kp_silla_' + nombre + ']')
  }

  // Sala de espera cerrada sobre el punto de aparición: allí se ve el video y se espera el /kpintro.
  function espera(server, p) {
    var nombre = p.username, d = server.persistentData
    mundo(server, 'forceload add ~-5 ~-5 ~5 ~5')
    en(server, 20, nombre, q => {
      if (!d.getBoolean('kp_espera')) {
        mundo(server, 'fill ~-4 300 ~-4 ~4 306 ~4 minecraft:deepslate_tiles hollow')
        mundo(server, 'fill ~-1 300 ~-1 ~1 300 ~1 minecraft:crying_obsidian')
        ;['~-3 301 ~-3', '~3 301 ~-3', '~-3 301 ~3', '~3 301 ~3'].forEach(c => mundo(server, 'setblock ' + c + ' minecraft:soul_lantern'))
        d.putBoolean('kp_espera', true)
      }
      q.persistentData.putBoolean('kp_en_cuarto', true)
      mundo(server, 'tp ' + nombre + ' ~0.5 301 ~0.5 180 0')
      mundo(server, 'forceload remove ~-5 ~-5 ~5 ~5')
      cmd(server, 'tellraw ' + nombre + ' {"text":"Espera a que estén todos conectados.","color":"gray"}')
      server.scheduleInTicks(40, () => elegirSitio(server))
    })
  }

  // Tiempos del video v13 a 20 ticks/s: computador 310-370, portal 548, negro 662, fin 692 (sin la toma de llegada: caen directo en la cueva).
  function intro(server, nombre) {
    var p = buscar(server, nombre)
    if (!p) return
    p.persistentData.putBoolean('kp_viajo', true)
    cmd(server, 'effect give ' + nombre + ' minecraft:invisibility 60 0 true')
    p.sendData('kp_video', {})
    var s = (ticks, id, vol) => en(server, ticks, nombre, () => sonido(server, nombre, id, vol))
    for (var j = 0; j < 45; j += 4) s(315 + j, 'minecraft:block.stone_button.click_on', 0.35)
    s(548, 'minecraft:block.portal.trigger', 1.3)
    s(552, 'minecraft:entity.lightning_bolt.thunder', 0.6)
    s(562, 'minecraft:entity.warden.sonic_charge', 1)
    s(600, 'minecraft:entity.enderman.teleport', 0.6)
    s(650, 'minecraft:block.portal.travel', 1)
  }

  function llegada(server, nombre) {
    var p = buscar(server, nombre)
    if (!p) return
    cmd(server, 'effect clear ' + nombre + ' minecraft:invisibility')
    cmd(server, 'effect clear ' + nombre + ' minecraft:blindness')
    cmd(server, 'effect clear ' + nombre + ' minecraft:darkness')
    var x = p.x, y = p.y, z = p.z
    filmar(p, [
      [0, x + 3.5, y + 4.5, z + 3.5, x, y + 0.5, z],
      [2500, x - 3, y + 3, z + 3, x, y + 1, z],
      [5000, x, y + 1.62, z, x, y + 1.62, z - 6]
    ])
    aqui(server, nombre, 'particle minecraft:reverse_portal ~ ~1 ~ 0.4 1 0.4 0.5 300 force')
    sonido(server, nombre, 'minecraft:block.portal.travel', 1.4)
    en(server, 60, nombre, () => sonido(server, nombre, 'minecraft:entity.ender_dragon.growl', 0.7))
    en(server, 110, nombre, () => cmd(server, 'tellraw ' + nombre + ' {"text":"¿Dónde estamos...? Sigue el pasillo.","color":"#c9a8ff","italic":true}'))
  }

  // El sitio se elige durante la espera: generar terreno lejano congela el server unos segundos.
  // El santuario se construye bajo él; quien llega tarde cae en el mismo.
  var Altura = Java.loadClass('net.minecraft.world.level.levelgen.Heightmap$Types')
  var BlockPos = Java.loadClass('net.minecraft.core.BlockPos')
  var eligiendo = false
  function elegirSitio(server) {
    var d = server.persistentData
    if (d.getBoolean('kp_sitio') || eligiendo) return
    eligiendo = true
    var l = server.overworld(), sp = l.getSharedSpawnPos(), X = sp.x, Z = sp.z, S = 0
    for (var i = 0; i < 10; i++) {
      var r = 600 + Math.random() * 900, a = Math.random() * 6.2831853
      var x = Math.round(sp.x + r * Math.cos(a)), z = Math.round(sp.z + r * Math.sin(a))
      l.getChunk(x >> 4, z >> 4)
      var h = l.getHeight(Altura.MOTION_BLOCKING_NO_LEAVES, x, z)
      if (h > 55 && l.getBlockState(new BlockPos(x, h - 1, z)).getFluidState().isEmpty()) { X = x; Z = z; S = h; break }
    }
    if (!S) S = l.getHeight(Altura.MOTION_BLOCKING_NO_LEAVES, X, Z)
    var Y = Math.max(-50, Math.min(S - 45, 20))
    console.info('kp sitio ' + X + ' ' + S + ' ' + Z)
    d.putDouble('kp_x', X + 0.5); d.putDouble('kp_y', S); d.putDouble('kp_z', Z + 0.5)
    var zona = (X - 20) + ' ' + (Z - 66) + ' ' + (X + 20) + ' ' + (Z + 10)
    mundo(server, 'forceload add ' + zona)
    for (var cx = (X - 20) >> 4; cx <= (X + 20) >> 4; cx++) for (var cz = (Z - 66) >> 4; cz <= (Z + 10) >> 4; cz++) l.getChunk(cx, cz)
    global.kpSantuario(server, X, Y, Z)
    mundo(server, 'forceload remove ' + zona)
    d.putBoolean('kp_sitio', true)
  }

  function viajar(server, nombres) {
    elegirSitio(server)
    nombres.forEach(nombre => en(server, 1, nombre, () => intro(server, nombre)))
    server.scheduleInTicks(678, () => viajar2(server, nombres))
  }
  function viajar2(server, nombres) {
    var d = server.persistentData
    if (!d.getBoolean('kp_sitio')) { server.scheduleInTicks(20, () => viajar2(server, nombres)); return }
    cmd(server, 'time set 1000')
    var x = d.getInt('kp_sx') + 0.5, y = d.getInt('kp_sy'), z = d.getInt('kp_sz') + 0.5
    nombres.forEach((nombre, i) => {
      var p = buscar(server, nombre)
      if (!p) return
      var dx = [0, -1.5, 1.5, -1.5, 1.5, 0][i % 6], dz = [0, -1, -1, 1, 1, 2][i % 6]
      p.persistentData.putBoolean('kp_en_cuarto', false)
      cmd(server, 'effect clear ' + nombre + ' minecraft:mining_fatigue')
      cmd(server, 'effect give ' + nombre + ' minecraft:resistance 20 4 true')
      mundo(server, 'tp ' + nombre + ' ' + (x + dx) + ' ' + y + ' ' + (z + dz) + ' 180 0')
      mundo(server, 'spawnpoint ' + nombre + ' ' + Math.floor(x) + ' ' + y + ' ' + Math.floor(z))
      en(server, 15, nombre, () => llegada(server, nombre))
    })
  }

  // El final: la pantalla devuelve al jugador, aparece quien dejó el cuaderno, saluda y se va.
  function final(server, p) {
    var nombre = p.username
    var vuelta = 'execute in ' + String(p.level.dimension) + ' run tp ' + nombre + ' ' + p.x + ' ' + p.y + ' ' + p.z
    p.persistentData.putBoolean('kp_vio_final', true)
    cmd(server, 'effect give ' + nombre + ' minecraft:darkness 6 0 true')
    sonido(server, nombre, 'minecraft:block.portal.travel', 1)
    alCuarto(server, p, q => {
      var x = (q.persistentData.getInt('kp_cuarto') - 1) * PASO
      alSitio(server, nombre, x)
      var cx = q.x, cy = q.y, cz = q.z, sz = cz - 1
      var hx = cx - 2, hz = cz + 1
      cmd(server, 'effect clear ' + nombre + ' minecraft:darkness')
      pantalla(server, x, 'portal'); luz(server, x, 0)
      sentar(server, nombre)
      filmar(q, [
        [0, cx, cy + 1.8, sz - 0.35, cx, cy + 1.7, sz - 2],
        [1500, cx, cy + 1.8, sz - 0.35, cx, cy + 1.7, sz - 2],
        [5000, cx + 2.2, cy + 2.8, cz + 2, cx, cy + 1.2, sz],
        [7500, cx + 2.2, cy + 2.8, cz + 2, cx, cy + 1.2, sz],
        [10000, cx + 1.2, cy + 2.2, sz - 0.25, hx, cy + 1.4, hz],
        [15000, cx + 0.6, cy + 2, sz - 0.3, hx, cy + 1.4, hz],
        [18000, cx + 0.6, cy + 2.1, cz + 0.9, cx, cy + 1.6, sz - 1.2],
        [22000, cx + 2.2, cy + 3.2, cz + 2.4, cx, cy + 1.2, sz - 1]
      ])
      var t = (ticks, fn) => en(server, ticks, nombre, fn)
      for (var i = 5; i < 50; i += 5) t(i, () => particulas(server, nombre, 120))
      t(55, () => { pantalla(server, x, 'blanca'); sonido(server, nombre, 'minecraft:block.beacon.deactivate', 1) })
      t(70, () => { pantalla(server, x, 'juego'); luz(server, x, 1); sonido(server, nombre, 'minecraft:block.note_block.chime', 0.8) })
      var capa = '{id:"minecraft:leather_chestplate",Count:1b,tag:{display:{color:2826274}}}'
      var botas = '{id:"minecraft:leather_boots",Count:1b,tag:{display:{color:1710618}}}'
      var pantalon = '{id:"minecraft:leather_leggings",Count:1b,tag:{display:{color:2236962}}}'
      var capucha = '{id:"minecraft:leather_helmet",Count:1b,tag:{display:{color:2826274}}}'
      var cazador = '@e[tag=kp_cazador_' + nombre + ']'
      var efecto = () => mundo(server, 'particle minecraft:soul ' + hx + ' ' + (cy + 1) + ' ' + hz + ' 0.3 0.8 0.3 0.02 60 force')
      t(160, () => {
        mundo(server, 'summon minecraft:armor_stand ' + hx + ' ' + cy + ' ' + hz + ' {Invulnerable:1b,NoGravity:1b,ShowArms:1b,NoBasePlate:1b,DisabledSlots:4144959,Tags:["kp_cazador","kp_cazador_' + nombre + '"],Rotation:[-135f,0f],ArmorItems:[' + botas + ',' + pantalon + ',' + capa + ',' + capucha + ']}')
        efecto()
        sonido(server, nombre, 'minecraft:particle.soul_escape', 0.8)
      })
      // Inclina la cabeza y el cuerpo: gracias.
      t(230, () => { cmd(server, 'data merge entity ' + cazador.replace(']', ',limit=1]') + ' {Pose:{Head:[35f,0f,0f],Body:[12f,0f,0f]}}'); sonido(server, nombre, 'minecraft:block.amethyst_block.chime', 1) })
      t(300, () => { efecto(); cmd(server, 'kill ' + cazador); sonido(server, nombre, 'minecraft:entity.experience_orb.pickup', 0.5) })
      t(420, () => cmd(server, 'effect give ' + nombre + ' minecraft:darkness 3 0 true'))
      t(445, r => {
        parar(server, nombre)
        cmd(server, vuelta)
        r.persistentData.putBoolean('kp_en_cuarto', false)
        cmd(server, 'time set 1000')
        server.scheduleInTicks(200, () => { if (!alguienEnCuarto(server)) quitarCiudad(server) })
        cmd(server, 'effect clear ' + nombre + ' minecraft:mining_fatigue')
        cmd(server, 'effect clear ' + nombre + ' minecraft:darkness')
      })
    })
  }

  global.kpFinal = server => {
    server.persistentData.putBoolean('kp_final', true)
    server.scheduleInTicks(200, () => server.players.forEach(p => final(server, p)))
  }

  ServerEvents.commandRegistry(event => {
    var C = event.commands
    event.register(C.literal('kpintro').requires(s => s.hasPermission(2)).executes(ctx => {
      var server = ctx.source.server
      var nombres = []
      server.players.forEach(p => { if (p.persistentData.getBoolean('kp_en_cuarto') && !p.persistentData.getBoolean('kp_viajo')) nombres.push(p.username) })
      if (!nombres.length) { ctx.source.sendSystemMessage(Text.of('No hay nadie esperando.')); return 0 }
      server.persistentData.putBoolean('kp_intro', true)
      viajar(server, nombres)
      ctx.source.sendSystemMessage(Text.of('Empieza el viaje para ' + nombres.length + ' jugadores.'))
      return 1
    }))
    // Saca a los conectados de la marca "en el cuarto" si quedó colgada (pone fatiga minera cada segundo).
    event.register(C.literal('kpsincuarto').requires(s => s.hasPermission(2)).executes(ctx => {
      var server = ctx.source.server, quitados = []
      server.players.forEach(p => {
        // Marca el viaje como hecho: si no, al reconectar vuelve a la sala de espera (mundo de pruebas).
        p.persistentData.putBoolean('kp_viajo', true)
        if (!p.persistentData.getBoolean('kp_en_cuarto')) return
        p.persistentData.putBoolean('kp_en_cuarto', false)
        cmd(server, 'effect clear ' + p.username + ' minecraft:mining_fatigue')
        quitados.push(p.username)
      })
      console.info('kpsincuarto: ' + (quitados.join(', ') || 'nadie'))
      return 1
    }))
    // Construye el santuario de llegada sin esperar al primer jugador (pausar Chunky antes).
    event.register(C.literal('kpsitio').requires(s => s.hasPermission(2)).executes(ctx => {
      elegirSitio(ctx.source.server)
      return 1
    }))
    event.register(C.literal('kpfinal').requires(s => s.hasPermission(2)).executes(ctx => {
      global.kpFinal(ctx.source.server)
      return 1
    }))
  })

  PlayerEvents.loggedIn(event => {
    var server = event.server, nombre = event.player.username
    en(server, 40, nombre, p => {
      var d = p.persistentData
      if (!d.getBoolean('kp_viajo')) {
        // Quien llega cuando los demás ya viajaron, ve el video y cae solo en el santuario.
        if (server.persistentData.getBoolean('kp_intro')) viajar(server, [nombre])
        else espera(server, p)
      } else if (d.getBoolean('kp_en_cuarto') && server.persistentData.getBoolean('kp_sitio')) viajar2(server, [nombre])
      else if (server.persistentData.getBoolean('kp_final') && !d.getBoolean('kp_vio_final')) final(server, p)
    })
  })

  PlayerEvents.tick(event => {
    var p = event.player
    // p.age no avanza en jugadores: el reloj es el del server.
    if (event.server.getTickCount() % 20 != 0 || !p.persistentData.getBoolean('kp_en_cuarto')) return
    var s = event.server
    cmd(s, 'effect give ' + p.username + ' minecraft:mining_fatigue 3 10 true')
    cmd(s, 'effect give ' + p.username + ' minecraft:saturation 3 0 true')
  })
})()
