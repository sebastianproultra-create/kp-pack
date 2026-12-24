// Tope de animales de Naturalist (lag 2026-12-23: 390 pavos y ~400 osos cargados). No aparece uno nuevo si ya hay
// KPN_MAX del mismo tipo cerca. Los animales no desaparecen solos, por eso se acumulaban.
var KPN_MAX = 4, KPN_R = 48

global.kpnSobra = (level, en) => {
  if (en.customName || en.leashed || (en.isTame && en.isTame())) return false
  var t = String(en.type), n = 0
  level.getEntitiesWithin(en.boundingBox.inflate(KPN_R)).forEach(o => { if (o != en && o.alive && String(o.type) == t) n++ })
  return n >= KPN_MAX
}

EntityEvents.spawned(e => {
  if (!String(e.entity.type).startsWith('naturalist:')) return
  if (global.kpnSobra(e.level, e.entity)) e.cancel()
})
