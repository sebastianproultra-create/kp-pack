// Saca de la sala de espera a quien la deja antes de la intro (pruebas en el server real).
ServerEvents.commandRegistry(event => {
  event.register(event.commands.literal('kpsoltar').requires(s => s.hasPermission(2)).executes(ctx => {
    ctx.source.server.players.forEach(p => { p.persistentData.putBoolean('kp_en_cuarto', false); p.removeAllEffects() })
    return 1
  }))
})
