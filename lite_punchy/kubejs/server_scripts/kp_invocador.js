// Invocadores de mutantes (pedido 2026-12-22): clic derecho, 3 s de aviso y aparece el mutante a unos 6 bloques.
// Solo en el mundo normal, lejos de las waystones (para no soltarlos en las bases) y uno cada 5 minutos por jugador.
var KPI_MUTANTE = { 'kubejs:invocador_zombie': 'mutantmonsters:mutant_zombie', 'kubejs:invocador_esqueleto': 'mutantmonsters:mutant_skeleton' }
var KPI_ESPERA = 300000, KPI_RADIO = 64, KPI_AVISO = 3
var KPI_WM = Java.loadClass('net.blay09.mods.waystones.core.WaystoneManager')
// getWaystones() da un Stream y Rhino no puede recorrerlo directamente: forEachPair de Guava sí.
var KPI_STREAMS = Java.loadClass('com.google.common.collect.Streams')

function kpiCercaWaystone(p) {
  var cerca = false
  var m = KPI_WM.get(p.server)
  KPI_STREAMS.forEachPair(m.getWaystones(), m.getWaystones(), (w, igual) => {
    var q = w.getPos()
    if (String(w.getDimension().location()) != 'minecraft:overworld') return
    var dx = q.x - p.x, dy = q.y - p.y, dz = q.z - p.z
    if (dx * dx + dy * dy + dz * dz < KPI_RADIO * KPI_RADIO) cerca = true
  })
  return cerca
}

// Hueco de 3x3 y 4 de alto con suelo firme.
function kpiCabe(level, x, y, z) {
  if (!level.getBlock(x, y - 1, z).blockState.blocksMotion()) return false
  for (var dx = -1; dx <= 1; dx++) for (var dz = -1; dz <= 1; dz++) for (var dy = 0; dy < 4; dy++) {
    var s = level.getBlock(x + dx, y + dy, z + dz).blockState
    if (s.blocksMotion() || !s.getFluidState().isEmpty()) return false
  }
  return true
}

// Empieza por donde mira el jugador y va abriendo hacia los lados.
function kpiSitio(p) {
  var giros = [0, 30, -30, 60, -60, 90, -90, 120, -120, 150, -150, 180]
  var alturas = [0, 1, -1, 2, -2, 3, -3]
  for (var r = 6; r >= 4; r--) for (var i = 0; i < giros.length; i++) for (var j = 0; j < alturas.length; j++) {
    var a = (p.yaw + giros[i]) * 0.0174533 // Math.PI no existe en este Rhino
    var x = Math.floor(p.x - Math.sin(a) * r), z = Math.floor(p.z + Math.cos(a) * r), y = Math.floor(p.y) + alturas[j]
    if (kpiCabe(p.level, x, y, z)) return [x, y, z]
  }
  return null
}

function kpiUsar(event) {
  var p = event.player, item = event.item
  var mutante = KPI_MUTANTE[String(item.id)]
  if (!mutante || p.isSpectator()) return
  var server = p.server, clave = 'kp_invocador_' + p.stringUuid
  var falta = KPI_ESPERA - (Date.now() - server.persistentData.getLong(clave))
  // Con un invocador en cada mano llega un segundo clic en el mismo instante.
  if (falta > KPI_ESPERA - 1000) return
  var no = t => p.setStatusMessage(Text.of(t).red())
  if (falta > 0) return no('El invocador aún no responde: espera ' + (falta > 60000 ? Math.ceil(falta / 60000) + ' min.' : Math.ceil(falta / 1000) + ' s.'))
  if (String(p.level.dimension) != 'minecraft:overworld') return no('Aquí no responde nadie: solo funciona en el mundo normal.')
  if (kpiCercaWaystone(p)) return no('Demasiado cerca de una waystone: aléjate ' + KPI_RADIO + ' bloques.')
  var s = kpiSitio(p)
  if (!s) return no('No hay sitio alrededor: busca un lugar más abierto.')

  server.persistentData.putLong(clave, Date.now())
  if (!p.isCreative()) item.shrink(1)
  p.swing(event.hand, true)
  var en = 'execute in minecraft:overworld positioned ' + (s[0] + 0.5) + ' ' + s[1] + ' ' + (s[2] + 0.5) + ' run '
  var manda = c => server.runCommandSilent(en + c)
  p.setStatusMessage(Text.of('Algo se acerca...').darkRed())
  for (var i = 0; i < KPI_AVISO; i++) {
    server.scheduleInTicks(1 + i * 20, () => {
      manda('particle minecraft:large_smoke ~ ~1 ~ 0.7 1 0.7 0.02 60 force')
      manda('particle minecraft:soul_fire_flame ~ ~0.2 ~ 0.9 0.1 0.9 0.01 20 force')
      manda('playsound minecraft:entity.warden.heartbeat hostile @a[distance=..48] ~ ~ ~ 2 0.7')
    })
  }
  server.scheduleInTicks(KPI_AVISO * 20, () => {
    manda('summon ' + mutante + ' ~ ~ ~ {Tags:["kp_invocado"]}')
    manda('particle minecraft:explosion ~ ~1.5 ~ 0.8 0.8 0.8 0 8 force')
    manda('playsound minecraft:entity.zombie_villager.converted hostile @a[distance=..48] ~ ~ ~ 2 0.5')
  })
}

ItemEvents.rightClicked('kubejs:invocador_zombie', event => kpiUsar(event))
ItemEvents.rightClicked('kubejs:invocador_esqueleto', event => kpiUsar(event))

ServerEvents.recipes(event => {
  event.shaped('kubejs:invocador_zombie', ['C C', 'OFO', 'C C'],
    { C: 'minecraft:rotten_flesh', O: 'minecraft:gold_ingot', F: 'kubejs:fragmento_coraza' }).id('kp:invocador_zombie')
  event.shaped('kubejs:invocador_esqueleto', ['H H', 'OFO', 'H H'],
    { H: 'minecraft:bone', O: 'minecraft:gold_ingot', F: 'kubejs:fragmento_coraza' }).id('kp:invocador_esqueleto')
})
