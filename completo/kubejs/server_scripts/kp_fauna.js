// Repoblación de fauna: el mundo está pregenerado y Minecraft casi solo pone animales al generar cada chunk,
// así que cazar los agota y los de Naturalist/Critters no salen en terreno viejo. Cada cierto tiempo, si un
// jugador tiene pocos animales cerca, aparece un grupo de los que su bioma pondría al generarse (vanilla y mods).
var FBlockPos = Java.loadClass('net.minecraft.core.BlockPos')
var FAltura = Java.loadClass('net.minecraft.world.level.levelgen.Heightmap$Types')
var FCategoria = Java.loadClass('net.minecraft.world.entity.MobCategory')
var FTipoAparicion = Java.loadClass('net.minecraft.world.entity.MobSpawnType')
var FReglas = Java.loadClass('net.minecraft.world.entity.SpawnPlacements')
var FMob = Java.loadClass('net.minecraft.world.entity.Mob')
var FCaja = Java.loadClass('net.minecraft.world.phys.AABB')

// El mundo se siente vacío con la densidad vanilla: se mantiene una veintena de animales grandes cerca de cada jugador.
var FAUNA_CADA = 20 * 60, FAUNA_MINIMO = 20, FAUNA_RADIO = 64, FAUNA_INTENTOS = 6, FAUNA_GRUPOS = 2, FAUNA_ANCHO = 0.6
var faunaReloj = 0

// Rhino convierte mal el MobCategory al llamar getMobs y devuelve la lista vacía: se invoca por reflexión.
var faunaGetMobs = null
function mobsDe(ms, cat) {
  if (!faunaGetMobs) {
    var ms2 = ms.getClass().getMethods()
    for (var k = 0; k < ms2.length; k++) {
      var t = ms2[k].getParameterTypes()
      if (t.length == 1 && t[0] == FCategoria) faunaGetMobs = ms2[k]
    }
  }
  return faunaGetMobs.invoke(ms, cat)
}

// Cuenta lo mismo que repoblarCerca pone (categoría CREATURE), no solo Animal: el escorpión de jungla de Naturalist
// es CREATURE pero no Animal, así que no contaba y llegaron a juntarse ~200 alrededor de un jugador quieto.
function animalesCerca(l, p) {
  // Columna entera: con ±48 de alto, un jugador en una cueva o en lo alto de un monte no veía a los animales de la
  // superficie, contaba 0 y añadía grupos cada minuto (se juntaron ~500 alrededor de una base, 2026-12-20).
  var caja = new FCaja(p.x - FAUNA_RADIO, -64, p.z - FAUNA_RADIO, p.x + FAUNA_RADIO, 320, p.z + FAUNA_RADIO)
  return l.getEntitiesOfClass(FMob, caja, e => e.getBbWidth() >= FAUNA_ANCHO && esCriatura(String(e.getType()))).size()
}

// En KubeJS e.getType() devuelve el id en texto, no el EntityType: la categoría se busca por id.
var FTipoEntidad = Java.loadClass('net.minecraft.world.entity.EntityType'), faunaCategoria = {}
function esCriatura(id) {
  if (!(id in faunaCategoria)) faunaCategoria[id] = String(FTipoEntidad.byString(id).get().getCategory().name()) == 'CREATURE'
  return faunaCategoria[id]
}

function idTipo(t) { return String(t.builtInRegistryHolder().key().location()) }

// El mundo viejo ya está lleno de animales vanilla: se prefieren las especies de mods (70%), por peso dentro de cada grupo.
function elegirEspecie(lista) {
  var mods = [], todos = []
  for (var i = 0; i < lista.size(); i++) {
    var d = lista.get(i)
    if (d.type.getWidth() < FAUNA_ANCHO) continue
    todos.push(d)
    if (idTipo(d.type).indexOf('minecraft:') != 0) mods.push(d)
  }
  if (!todos.length) return null
  var grupo = mods.length && Math.random() < 0.7 ? mods : todos
  var total = 0
  grupo.forEach(d => total += d.getWeight().asInt())
  var r = Math.random() * total
  for (var k = 0; k < grupo.length; k++) { r -= grupo[k].getWeight().asInt(); if (r < 0) return grupo[k] }
  return grupo[grupo.length - 1]
}

// Devuelve el id del grupo que apareció, o null.
var faunaMotivos = []
function repoblarCerca(l, p) {
  faunaMotivos = []
  for (var i = 0; i < FAUNA_INTENTOS; i++) {
    var a = Math.random() * 6.283, d = 24 + Math.random() * 24
    var x = Math.floor(p.x + Math.cos(a) * d), z = Math.floor(p.z + Math.sin(a) * d)
    if (!l.hasChunkAt(new FBlockPos(x, 64, z))) { faunaMotivos.push('sin chunk'); continue }
    var pos = new FBlockPos(x, l.getHeight(FAltura.MOTION_BLOCKING_NO_LEAVES, x, z), z)
    var lista = mobsDe(l.getBiome(pos).value().getMobSettings(), FCategoria.CREATURE).unwrap()
    if (lista.isEmpty()) { faunaMotivos.push(String(l.getBiome(pos).unwrapKey().get().location()) + ' sin animales'); continue }
    var dato = elegirEspecie(lista)
    if (!dato) { faunaMotivos.push('solo bichos chicos'); continue }
    var tipo = dato.type
    if (!FReglas.checkSpawnRules(tipo, l, FTipoAparicion.NATURAL, pos, l.random)) { faunaMotivos.push(idTipo(tipo) + ' no cabe en ' + l.getBlockState(pos.below()).getBlock().getDescriptionId() + ' y' + pos.getY()); continue }
    var n = dato.minCount + Math.floor(Math.random() * (dato.maxCount - dato.minCount + 1))
    var puestos = 0
    for (var k = 0; k < Math.max(2, n); k++) {
      var q = new FBlockPos(x + Math.floor(Math.random() * 5) - 2, 0, z + Math.floor(Math.random() * 5) - 2)
      q = new FBlockPos(q.getX(), l.getHeight(FAltura.MOTION_BLOCKING_NO_LEAVES, q.getX(), q.getZ()), q.getZ())
      if (FReglas.checkSpawnRules(tipo, l, FTipoAparicion.NATURAL, q, l.random) && tipo.spawn(l, q, FTipoAparicion.NATURAL)) puestos++
    }
    if (puestos) return idTipo(tipo) + ' x' + puestos + ' en ' + x + ' ' + z
  }
  return null
}

function repoblar(server, forzar) {
  var l = server.overworld(), hechos = []
  server.players.forEach(p => {
    if (String(p.level.dimension) != 'minecraft:overworld' || p.isSpectator()) return
    if (!forzar && animalesCerca(l, p) >= FAUNA_MINIMO) return
    for (var g = 0; g < FAUNA_GRUPOS; g++) {
      if (!forzar && animalesCerca(l, p) >= FAUNA_MINIMO) break
      var r = repoblarCerca(l, p)
      if (r) hechos.push(p.username + ': ' + r)
    }
  })
  return hechos
}

ServerEvents.tick(event => {
  if (++faunaReloj % FAUNA_CADA) return
  repoblar(event.server, false)
})

ServerEvents.commandRegistry(event => {
  var C = event.commands
  // Censo de mobs a 160 bloques de cada jugador, por mod: para comprobar si salen los animales nuevos.
  event.register(C.literal('kpcenso').requires(s => s.hasPermission(2)).executes(ctx => {
    var server = ctx.source.server, l = server.overworld(), out = []
    var FMobC = Java.loadClass('net.minecraft.world.entity.Mob')
    server.players.forEach(p => {
      var caja = new FCaja(p.x - 160, p.y - 96, p.z - 160, p.x + 160, p.y + 96, p.z + 160)
      var cuenta = {}
      l.getEntitiesOfClass(FMobC, caja).forEach(e => { var t = String(e.type); cuenta[t] = (cuenta[t] || 0) + 1 })
      var partes = Object.keys(cuenta).sort((x, y) => cuenta[y] - cuenta[x]).map(t => t.replace('minecraft:', '') + ' ' + cuenta[t])
      out.push(p.username + ' (' + Math.floor(p.x) + ' ' + Math.floor(p.z) + '): ' + partes.join(', '))
    })
    console.info(out.join(' || '))
    ctx.source.sendSuccess(Text.of(out.join(' || ') || 'nadie'), false)
    return 1
  }))
  event.register(C.literal('kpfauna').requires(s => s.hasPermission(2)).executes(ctx => {
    var server = ctx.source.server
    var p = ctx.source.player
    var antes
    try { antes = p ? animalesCerca(server.overworld(), p) : -1 } catch (e) { ctx.source.sendFailure(Text.red('kpfauna cerca: ' + e)); return 0 }
    var hechos
    try { hechos = repoblar(server, true) } catch (e) { ctx.source.sendFailure(Text.red('kpfauna: ' + e)); return 0 }
    ctx.source.sendSuccess(Text.gold('Animales cerca: ' + antes + '. ' + (hechos.length ? hechos.join(' | ') : 'No encontró sitio válido: ' + faunaMotivos.join(', '))), false)
    return 1
  }))
})
