// Al morir se pierde la experiencia hacia el siguiente punto del árbol, nunca los puntos ya ganados.
const CATEGORIAS_ARBOL = ['skill_tree_rpgs:class_skills', 'skill_tree_rpgs:weapon_skills']

// experience set pone la experiencia TOTAL (borraba los puntos ganados): se resta solo el avance del nivel actual.
const SkillsAPIMuerte = Java.loadClass('net.puffish.skillsmod.api.SkillsAPI')
const RLMuerte = Java.loadClass('net.minecraft.resources.ResourceLocation')
EntityEvents.death('minecraft:player', event => {
  var p = event.entity
  CATEGORIAS_ARBOL.forEach(cat => {
    var c = SkillsAPIMuerte.getCategory(new RLMuerte(cat)).orElse(null)
    if (!c) return
    var exp = c.getExperience().orElse(null)
    if (exp) exp.setTotal(p, exp.getTotal(p) - exp.getCurrent(p))
  })
})

// El enemigo que mata a alguien no desaparece: se queda esperando junto a la tumba (pedido 2026-12-20).
EntityEvents.death('minecraft:player', event => {
  var k = event.source.actual
  if (!k || k.isPlayer() || !k.isLiving() || !k.setPersistenceRequired) return
  k.setPersistenceRequired()
  k.persistentData.putBoolean('kp_asesino', true)
})
