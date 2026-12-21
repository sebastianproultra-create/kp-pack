// Libro guía por clase: se entrega una vez al elegir clase (altar del santuario: da la raíz del árbol). /kpguia lo vuelve a dar.
// Rhino falla con const/let dentro de bloques que se repiten: todo con var.
;(function () {
var GUIAS = {
  // GUIAS GENERADAS (guias.py)
  guerrero: { titulo: "Guía del Guerrero", paginas: [
    "§4§lGuía del Guerrero§r\n\nPrimera línea: aguantas golpes y abres paso. Tus armas son las §lhachas dobles, gujas y lanzas§r.\n\n§81. Lo básico\n2. Hechizos del libro\n3. Árbol de habilidades\n4. Builds",
    "§4§lLo básico§r\n\n§lHechizos:§r se aprenden en la §lMesa de vinculación§r con el libro de la clase, lapislázuli y niveles. Pon estanterías alrededor, como en la mesa de encantar: sin ellas solo salen los básicos.",
    "§4§lCómo se usan§r\n\nCon hacha doble, guja o lanza en la mano y el libro equipado sale la barra de hechizos:\n\n§l• Clic derecho:§r el primero\n§l• Teclas 1-9:§r los demás\n§l• Alt:§r usar la barra normal\n\nCon armas de otra clase pegas un 60% menos.",
    "§4§lEl árbol§r\n\n§lNo te da hechizos nuevos.§r Mejora los que ya aprendiste y añade pasivas (efectos automáticos).\n\nEn cada piso hay dos opciones: §lsolo puedes elegir una§r. La mejora de un hechizo solo sirve si lo tienes en el libro.",
    "§4§lHechizos del libro§r\n\n§8Entre paréntesis: nivel que pide la mesa.§r\n\n§lLanzamiento Desgarrador§r (20)\nLanzas tu arma al objetivo (12 bloques): daño y le bajas la armadura. Recarga 8 s.",
    "§lLanzamiento de Red§r (20)\nMantén pulsado y suelta: la red golpea más fuerte y vuela más lejos cuanto más cargues. Inmoviliza. Recarga 12 s.\n\n§lCarga§r (30)\nCorres más rápido, no te empujan y te quitas lo que te frena. 2 s. Recarga 12 s.",
    "§lGrito Desmoralizador§r (30)\nLos enemigos cercanos (12 bloques) pegan menos 8 s. Recarga 12 s.\n\n§lGolpe Mortal§r (40)\nGolpe hacia abajo con mucho daño extra de arma y sangrado. Recarga 15 s.",
    "§lÚltima Resistencia§r (40)\nTe plantas y canalizas: cada carga sube tu vida máxima y resistencia al empuje, hasta +100% con 4 cargas. Recarga 60 s.",
    "§4§lÁrbol: piso 1§r\n§8Los nodos pequeños dan +1% de daño de ataque.§r\n\n§lRacha Asesina§r\nMatar sube tu daño de ataque 8 s (hasta 2 veces).\n\n§0— o —\n\n§lVitalidad§r\nBloquear con escudo: 50% de subir tu evasión 8 s (hasta 2 veces).",
    "§4§lÁrbol: piso 2§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lLanzamiento Desgarrador§r: +10% poder.\n• §lRebotante:§r rebota a 1 enemigo más\n• §lContundente:§r empuja más\n\n§lLanzamiento de Red§r: +5 bloques.\n• §lRed Rebotante:§r rebota a 2 más\n• §lReforzadas:§r inmoviliza 2 s más",
    "§4§lÁrbol: piso 2§r\n§8Pasiva. Rodar = la tecla de esquivar.§r\n\n§lInterceptar§r\nAl rodar: 25% de reiniciar Carga.\n\n§0— o —\n\n§lSegundo Aliento§r\nAl rodar: 50% de curarte un 10% de la vida.",
    "§4§lÁrbol: piso 3§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lCarga§r: te libera de lo que te frena.\n• §lResistencia:§r dura 1 s más\n• §lGolpe Aturdidor:§r el siguiente golpe aturde 2 s\n\n§lGrito§r: +2 bloques de radio.\n• §lDe Batalla:§r más daño a tus aliados 6 s\n• §lDesafiante:§r los enemigos te atacan a ti",
    "§4§lÁrbol: piso 3§r\n§8Pasiva.§r\n\n§lEnfurecer§r\nAl recibir daño, a veces creces y pegas más rápido, pero recibes más daño (hasta 2 veces).\n\n§0— o —\n\n§lOnda de Choque§r\nSi te pegan con menos de 30% de vida: onda que aturde a los cercanos 4 s.",
    "§4§lÁrbol: piso 4§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lGolpe Mortal§r: +10% daño.\n• §lTemeridad:§r críticos 6 s, recibes el doble\n• §lPúas:§r línea de púas que lanza al aire\n\n§lÚltima Resistencia§r: recarga 5 s menor.\n• §lColoso:§r te agranda y quita daño\n• §lVenganza:§r bloquear acelera tus golpes",
    "§4§lSuerte en los jefes§r\n\nEl botín es §lcompartido§r: cae una vez para todo el grupo.\n\nLos jefes hito y los del Nether y el End pueden soltar un arma brillante de cualquier clase. Repitan jefes e intercambien.",
    "§4§lBuilds§r\n\n§lTanque§r\nVitalidad, Red, Segundo Aliento, Grito Desafiante, Onda de Choque, Coloso.\n\n§lDestructor§r\nRacha Asesina, Desgarrador, Interceptar, Golpe Aturdidor, Enfurecer, Temeridad."
  ] },
  picaro: { titulo: "Guía del Pícaro", paginas: [
    "§7§lGuía del Pícaro§r\n\nGolpes rápidos, críticos y sigilo. Tus armas son las §ldagas y hoces§r (una en cada mano).\n\n§81. Lo básico\n2. Hechizos del libro\n3. Árbol de habilidades\n4. Builds",
    "§7§lLo básico§r\n\n§lHechizos:§r se aprenden en la §lMesa de vinculación§r con el libro de la clase, lapislázuli y niveles. Pon estanterías alrededor, como en la mesa de encantar: sin ellas solo salen los básicos.",
    "§7§lCómo se usan§r\n\nCon dagas u hoces en la mano y el libro equipado sale la barra de hechizos:\n\n§l• Clic derecho:§r el primero\n§l• Teclas 1-9:§r los demás\n§l• Alt:§r usar la barra normal\n\nCon armas de otra clase pegas un 60% menos.",
    "§7§lEl árbol§r\n\n§lNo te da hechizos nuevos.§r Mejora los que ya aprendiste y añade pasivas (efectos automáticos).\n\nEn cada piso hay dos opciones: §lsolo puedes elegir una§r. La mejora de un hechizo solo sirve si lo tienes en el libro.",
    "§8§lHechizos del libro§r\n\n§8Entre paréntesis: nivel que pide la mesa.§r\n\n§lCortar & Picar§r (20)\nTrance de 15 s: cada golpe acumula poder extra. Recarga 15 s.",
    "§lPolvo de Choque§r (20)\nAturde a los enemigos cercanos (5 bloques) 2 s. Recarga 16 s.\n\n§lPaso de Sombra§r (30)\nApareces detrás de tu objetivo (15 bloques). Recarga 12 s.",
    "§lTrampa para Osos§r (30)\nPones 3 trampas a tu alrededor: el primero que pisa recibe daño y queda inmóvil 3 s. Recarga 15 s.\n\n§lDesvanecer§r (40)\nSigilo 8 s. Se rompe si haces algo o te pegan. Recarga 30 s.",
    "§lMutilar§r (40)\nDesgarras lo que tengas delante con las dos armas a la vez. Recarga 12 s.",
    "§8§lÁrbol: piso 1§r\n§8Los nodos pequeños dan +1% de daño de ataque.§r\n\n§lFractura§r\nTus golpes a veces hieren: daño y le bajan la armadura 6 s.\n\n§0— o —\n\n§lCuchillas Envenenadas§r\nTus golpes a veces envenenan 8 s (según tu daño).",
    "§8§lÁrbol: piso 2§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lCortar & Picar§r: recarga 2 s menor.\n• §lFuria de Hojas:§r +2 cargas máximas\n• §lPies Ligeros:§r tus golpes te dan velocidad\n\n§lPolvo de Choque§r: dura 1 s más.\n• §lExplosivo:§r 50% de explosiones extra\n• §lCortina de Humo:§r humo que da evasión a aliados",
    "§8§lÁrbol: piso 2§r\n§8Pasiva. Rodar = la tecla de esquivar.§r\n\n§lOportunista§r\nAl rodar: a veces tu siguiente golpe (5 s) es crítico seguro.\n\n§0— o —\n\n§lEsquiva Lateral§r\nAl rodar: más evasión, acumulable. Se pierde al recibir daño.",
    "§8§lÁrbol: piso 3§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lTrampa para Osos§r: +5% crítico.\n• §lCobertura:§r 3 trampas más, más lejos\n• §lDentadas:§r hacen sangrar 6 s\n\n§lPaso de Sombra§r: +3 bloques.\n• §lEmboscada:§r el siguiente golpe pega más\n• §lManto:§r te protege de 1 ataque 5 s",
    "§8§lÁrbol: piso 3§r\n§8Pasiva.§r\n\n§lPreparación§r\nAl esquivar un ataque: 25% de reiniciar todas tus recargas.\n\n§0— o —\n\n§lBurlar la Muerte§r\nUn golpe mortal no te mata: quedas invulnerable 3 s.",
    "§8§lÁrbol: piso 4§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lMutilar§r: recarga 2 s menor.\n• §lEnvenenar:§r además envenena\n• §lGolpes Carmesí:§r te cura por cada enemigo golpeado\n\n§lDesvanecer§r: dura 2 s más.\n• §lSigilo Profundo:§r +8 s de sigilo\n• §lVelocidad Sigilosa:§r en sigilo no vas lento",
    "§8§lSuerte en los jefes§r\n\nEl botín es §lcompartido§r: cae una vez para todo el grupo.\n\nLos jefes hito y los del Nether y el End pueden soltar un arma brillante de cualquier clase. Repitan jefes e intercambien.",
    "§8§lBuilds§r\n\n§lAsesino§r (críticos)\nFractura, Cortar & Picar, Oportunista, Paso de Sombra, Preparación, Mutilar.\n\n§lVeneno y trampas§r\nCuchillas Envenenadas, Polvo de Choque, Esquiva Lateral, Trampa, Burlar la Muerte, Envenenar."
  ] },
  paladin: { titulo: "Guía del Paladín", paginas: [
    "§6§lGuía del Paladín§r\n\nGuerrero sagrado: pegas, curas y proteges. Tus armas son las §lclaymores, martillos y mazas§r.\n\n§81. Lo básico\n2. Hechizos del libro\n3. Árbol de habilidades\n4. Builds",
    "§6§lLo básico§r\n\n§lHechizos:§r se aprenden en la §lMesa de vinculación§r con el libro de la clase, lapislázuli y niveles. Pon estanterías alrededor, como en la mesa de encantar: sin ellas solo salen los básicos.",
    "§6§lCómo se usan§r\n\nCon claymore, martillo o maza en la mano y el libro equipado sale la barra de hechizos:\n\n§l• Clic derecho:§r el primero\n§l• Teclas 1-9:§r los demás\n§l• Alt:§r usar la barra normal\n\nCon armas de otra clase pegas un 60% menos.",
    "§6§lEl árbol§r\n\n§lNo te da hechizos nuevos.§r Mejora los que ya aprendiste y añade pasivas (efectos automáticos).\n\nEn cada piso hay dos opciones: §lsolo puedes elegir una§r. La mejora de un hechizo solo sirve si lo tienes en el libro.",
    "§6§lHechizos del libro§r\n\n§8Entre paréntesis: nivel que pide la mesa.§r\n\n§lCuración Rápida§r (20)\nTe curas a ti o a un aliado (16 bloques). Recarga 6 s.",
    "§lGolpes Benditos§r (20)\nBendices tu arma 5 veces: cada golpe gasta una y hace daño mágico extra. Recarga 12 s.\n\n§lJuicio§r (30)\nGolpe de luz en área alrededor del objetivo (16 bloques); aturde un momento. Recarga 15 s.",
    "§lProtección Divina§r (30)\nTe protege de los siguientes ataques durante 8 s. Recarga 30 s.\n\n§lEstandarte de Batalla§r (40)\nTú y tus aliados cercanos atacan más rápido y no los empujan. Recarga 45 s.",
    "§lInmolación§r (40)\nEstallas en fuego sagrado: quemas a los cercanos y curas a los aliados. Recarga 12 s.",
    "§6§lÁrbol: piso 1§r\n§8Los nodos pequeños dan +1% de poder.§r\n\n§lReducto§r\nBloquear con escudo te da armadura 8 s (hasta 2 veces).\n\n§0— o —\n\n§lVenganza§r\nLos críticos suben tu daño de ataque (hasta 2 veces).",
    "§6§lÁrbol: piso 2§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lCuración Rápida§r: +10% poder.\n• §lFuerza Divina:§r curar sube tu daño 8 s\n• §lPurificar:§r también quita un efecto malo\n\n§lGolpes Benditos§r: 1 bendición más.\n• §lSello de la Luz:§r cada golpe te cura\n• §lSello de la Ira:§r +20% daño",
    "§6§lÁrbol: piso 2§r\n§8Pasiva. Rodar = la tecla de esquivar.§r\n\n§lConvicción§r\nAl rodar: 50% de reiniciar Golpes Benditos y Curación Rápida.\n\n§0— o —\n\n§lBendición de Libertad§r\nRodar te quita todo lo que te frena.",
    "§6§lÁrbol: piso 3§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lProtección Divina§r: dura 2 s más.\n• §lBúsqueda:§r además corres más rápido\n• §lBendita:§r protege de 1 ataque más\n\n§lJuicio§r: +5% crítico.\n• §lPotenciado:§r +20% daño\n• §lDe Mando:§r los golpeados te atacan a ti",
    "§6§lÁrbol: piso 3§r\n§8Pasiva.§r\n\n§lDefensor Ardiente§r\nSi te pegan con menos de 30% de vida, tu vida máxima sube 60 s.\n\n§0— o —\n\n§lMartillo Divino§r\nTus golpes lanzan un martillo que rebota a 2 enemigos.",
    "§6§lÁrbol: piso 4§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lEstandarte§r: recarga 5 s menor.\n• §lPersistente:§r dura 4 s más\n• §lProtector:§r además quita daño\n\n§lInmolación§r: +1 bloque de radio.\n• §lCondenar:§r atrae a los enemigos\n• §lConsagración:§r deja el suelo ardiendo",
    "§6§lSuerte en los jefes§r\n\nEl botín es §lcompartido§r: cae una vez para todo el grupo.\n\nLos jefes hito y los del Nether y el End pueden soltar un arma brillante de cualquier clase. Repitan jefes e intercambien.",
    "§6§lBuilds§r\n\n§lProtector§r (tanque y apoyo)\nReducto, Curación Rápida, Bendición de Libertad, Juicio de Mando, Defensor Ardiente, Estandarte.\n\n§lCruzado§r (daño)\nVenganza, Golpes Benditos, Convicción, Juicio Potenciado, Martillo Divino, Inmolación."
  ] },
  sacerdote: { titulo: "Guía del Sacerdote", paginas: [
    "§6§lGuía del Sacerdote§r\n\nEl sanador del grupo: curas, escudas y castigas con luz. Tus armas son los §lbastones y varitas sagrados§r.\n\n§81. Lo básico\n2. Hechizos del libro\n3. Árbol de habilidades\n4. Builds",
    "§6§lLo básico§r\n\n§lHechizos:§r se aprenden en la §lMesa de vinculación§r con el libro de la clase, lapislázuli y niveles. Pon estanterías alrededor, como en la mesa de encantar: sin ellas solo salen los básicos.",
    "§6§lCómo se usan§r\n\nCon bastón o varita sagrada en la mano y el libro equipado sale la barra de hechizos:\n\n§l• Clic derecho:§r el primero\n§l• Teclas 1-9:§r los demás\n§l• Alt:§r usar la barra normal\n\nCuanto más poder de curación, más curas. Con armas de otra clase pegas un 60% menos.",
    "§6§lEl árbol§r\n\n§lNo te da hechizos nuevos.§r Mejora los que ya aprendiste y añade pasivas (efectos automáticos).\n\nEn cada piso hay dos opciones: §lsolo puedes elegir una§r. La mejora de un hechizo solo sirve si lo tienes en el libro.",
    "§6§lHechizos del libro§r\n\n§8Entre paréntesis: nivel que pide la mesa.§r\n\n§lLuz Sagrada§r (20)\nRayo que mantienes: cura aliados y daña enemigos cada segundo (32 bloques). Recarga 10 s.",
    "§lLevitar§r (20)\nCanaliza para elevarte; al soltar bajas flotando. Recarga 24 s.\n\n§lCírculo de Curación§r (30)\nTe curas a ti y a los aliados cercanos (8 bloques) y les das absorción. Recarga 10 s.",
    "§lPenitencia§r (30)\n3 rayos sagrados a un enemigo; cada uno escuda a los aliados cerca. Recarga 12 s.\n\n§lBarrera§r (40)\nCúpula que frena proyectiles, magia y enemigos. Recarga 40 s.",
    "§lPozo de Luz§r (40)\nInvocas un pozo que cura a los aliados heridos cercanos. Recarga 45 s.",
    "§6§lÁrbol: piso 1§r\n§8Los nodos pequeños dan +1% de curación.§r\n\n§lEnfoque Curativo§r\nTus curas hacen que el aliado reciba más curación (hasta 4 veces).\n\n§0— o —\n\n§lCadencia del Conjurador§r\nTus hechizos: 50% de lanzar más rápido 8 s (hasta 2 veces).",
    "§6§lÁrbol: piso 2§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lLuz Sagrada§r: recarga 2 s menor.\n• §lGrácil:§r dura más\n• §lAbrasadora:§r +10% daño y quema\n\n§lLevitar§r: dura 2 s más.\n• §lSerenidad:§r recibes menos daño\n• §lElevación:§r también eleva a aliados",
    "§6§lÁrbol: piso 2§r\n§8Pasiva. Rodar = la tecla de esquivar.§r\n\n§lDesvanecimiento§r\nAl rodar, los monstruos cercanos te dejan y van por otros.\n\n§0— o —\n\n§lFavor Divino§r\nAl rodar: a veces tu siguiente hechizo es crítico seguro.",
    "§6§lÁrbol: piso 3§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lCírculo de Curación§r: +10% poder.\n• §lDisipación:§r quita un efecto malo\n• §lSantuario:§r además escuda 6 s\n\n§lPenitencia§r: dura 2 s más.\n• §lHisteria:§r los aliados atacan y lanzan más rápido\n• §lCastigo:§r el enemigo recibe más daño",
    "§6§lÁrbol: piso 3§r\n§8Pasiva.§r\n\n§lSupresión del Dolor§r\nCurar a quien tiene menos de 30% de vida le quita daño 30 s.\n\n§0— o —\n\n§lOrbes Celestiales§r\nCríticos y curas te dan orbes que dañan a quien te ataca.",
    "§6§lÁrbol: piso 4§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lPozo de Luz§r: dura 4 s más.\n• §lPurificadora:§r también quita efectos malos\n• §lPotenciado:§r +50% curación\n\n§lBarrera§r: recarga 5 s menor.\n• §lRefugio:§r dentro cura y purifica\n• §lDuración:§r dura 4 s más",
    "§6§lSuerte en los jefes§r\n\nEl botín es §lcompartido§r: cae una vez para todo el grupo.\n\nLos jefes hito y los del Nether y el End pueden soltar un arma brillante de cualquier clase. Repitan jefes e intercambien.",
    "§6§lBuilds§r\n\n§lSanador§r (curar al grupo)\nEnfoque Curativo, Círculo, Desvanecimiento, Santuario, Supresión del Dolor, Pozo Potenciado.\n\n§lInquisidor§r (daño con luz)\nCadencia, Luz Abrasadora, Favor Divino, Castigo, Orbes Celestiales, Refugio."
  ] },
  berserker: { titulo: "Guía del Berserker", paginas: [
    "§c§lGuía del Berserker§r\n\nFuria y sangre: cuanto más peleas, más pegas. Tu arma es el §lhacha de berserker§r.\n\n§81. Lo básico\n2. Hechizos del libro\n3. Árbol de habilidades\n4. Builds",
    "§c§lLo básico§r\n\n§lHechizos:§r se aprenden en la §lMesa de vinculación§r con el libro de la clase, lapislázuli y niveles. Pon estanterías alrededor, como en la mesa de encantar: sin ellas solo salen los básicos.",
    "§c§lCómo se usan§r\n\nCon hacha de berserker en la mano y el libro equipado sale la barra de hechizos:\n\n§l• Clic derecho:§r el primero\n§l• Teclas 1-9:§r los demás\n§l• Alt:§r usar la barra normal\n\nCon armas de otra clase pegas un 60% menos.",
    "§c§lEl árbol§r\n\n§lNo te da hechizos nuevos.§r Mejora los que ya aprendiste y añade pasivas (efectos automáticos).\n\nEn cada piso hay dos opciones: §lsolo puedes elegir una§r. La mejora de un hechizo solo sirve si lo tienes en el libro.",
    "§c§lHechizos del libro§r\n\n§8Entre paréntesis: nivel que pide la mesa.§r\n\n§lAprehender§r (20)\nGolpe amplio delante: atrae a los enemigos y les baja la armadura. Recarga 16 s.",
    "§lIra Salvaje§r (20)\nEntras en furia: más velocidad de ataque, se acumula hasta 9 veces. Recarga 15 s.\n\n§lArrebato§r (30)\nTe quitas efectos malos y pegas más. Con furia dura más. Recarga 30 s.",
    "§lGolpe Sangriento§r (30)\nGolpe fuerte que te cuesta algo de vida a cambio de absorción. Recarga 13 s.\n\n§lAjuste de Sangre§r (40)\nAbsorción según la vida que te falta; al acabar, lo que sobra te cura. Recarga 24 s.",
    "§lGuillotina Norteña§r (40)\nSaltas al objetivo y das un golpe letal: más daño cuantos más efectos malos tenga. Recarga 35 s.",
    "§c§lÁrbol: piso 1§r\n§8Los nodos pequeños dan un poco más de daño.§r\n\n§lFrenesí de Sangre§r\nPegar a quien sangra sube tu daño 8 s.\n\n§0— o —\n\n§lHendidura§r\n15% de daño extra según la vida máxima del enemigo.",
    "§c§lÁrbol: piso 2§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lAprehender§r: +10% poder.\n• §lBrazo Extendido:§r +1,5 bloques\n• §lAgarre Debilitante:§r heridas graves 6 s\n\n§lIra Salvaje§r: recarga 2 s menor.\n• §lTajos Furiosos:§r en furia, 25% de sangrado\n• §lCiego de Ira:§r recibes menos daño",
    "§c§lÁrbol: piso 2§r\n§8Pasiva. Rodar = la tecla de esquivar.§r\n\n§lArrebato de Agresión§r\nEn furia, al rodar: velocidad y más furia 5 s.\n\n§0— o —\n\n§lTajo Giratorio§r\nAl rodar das un tajo a los cercanos.",
    "§c§lÁrbol: piso 3§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lArrebato§r: recarga 2 s menor.\n• §lTemerario:§r tus golpes cambian vida por absorción\n• §lSalvaje:§r 1 nivel más de efecto\n\n§lGolpe Sangriento§r: +10% poder.\n• §lVorágine:§r sangrado alrededor\n• §lPrecisión Mortal:§r daño según vida máxima",
    "§c§lÁrbol: piso 3§r\n§8Pasiva.§r\n\n§lIra Inmortal§r\nUn golpe mortal no te mata: invulnerable 3 s.\n\n§0— o —\n\n§lRagnarok§r\nSi te dañan con un efecto: inmune a efectos y más rápido 5 s.",
    "§c§lÁrbol: piso 4§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lGuillotina§r: +10% poder.\n• §lÉxtasis:§r si matas, se reinicia\n• §lBelicista:§r si matas, más daño\n\n§lAjuste de Sangre§r: recarga 2 s menor.\n• §lRitual:§r los que sangran cerca reciben más daño\n• §lTransmisión:§r 25% de devolver daño",
    "§c§lSuerte en los jefes§r\n\nEl botín es §lcompartido§r: cae una vez para todo el grupo.\n\nLos jefes hito y los del Nether y el End pueden soltar un arma brillante de cualquier clase. Repitan jefes e intercambien.",
    "§c§lBuilds§r\n\n§lCarnicero§r (sangrado)\nFrenesí de Sangre, Ira Salvaje, Tajo Giratorio, Vorágine, Ira Inmortal, Ritual de Sangre.\n\n§lVerdugo§r (golpes enormes)\nHendidura, Aprehender, Arrebato de Agresión, Precisión Mortal, Ragnarok, Éxtasis."
  ] },
  elemental_agua: { titulo: "Guía del Mago de Agua", paginas: [
    "§b§lGuía del Mago de Agua§r\n\nMitad sanador, mitad mago: curas al grupo y empujas a los enemigos con olas. Tu arma es el §lbastón elemental§r.\n\n§81. Lo básico\n2. Hechizos del libro\n3. Árbol de habilidades\n4. Builds",
    "§b§lLo básico§r\n\n§lHechizos:§r se aprenden en la §lMesa de vinculación§r con el libro de la clase, lapislázuli y niveles. Pon estanterías alrededor, como en la mesa de encantar: sin ellas solo salen los básicos.",
    "§b§lCómo se usan§r\n\nCon bastón elemental en la mano y el libro equipado sale la barra de hechizos:\n\n§l• Clic derecho:§r el primero\n§l• Teclas 1-9:§r los demás\n§l• Alt:§r usar la barra normal\n\nCon armas de otra clase pegas un 60% menos.",
    "§b§lEl árbol§r\n\n§lNo te da hechizos nuevos.§r Mejora los que ya aprendiste y añade pasivas (efectos automáticos).\n\nEn cada piso hay dos opciones: §lsolo puedes elegir una§r. La mejora de un hechizo solo sirve si lo tienes en el libro.",
    "§b§lHechizos del libro§r\n\n§8Entre paréntesis: nivel que pide la mesa.§r\n\n§lBolas de Agua§r (20)\nDisparas varias bolas de agua (32 bloques). Recarga 10 s.",
    "§lRayo de Burbujas§r (20)\nCono corto de burbujas: daña enemigos y cura aliados. Recarga 15 s.\n\n§lAgua de Manantial§r (30)\nExplosión de agua a tu alrededor: cura aliados y daña enemigos. Recarga 20 s.",
    "§lHidrorrayo§r (30)\nRayo de agua a presión que mantienes (32 bloques); empapa. Recarga 22 s.\n\n§lMaremoto§r (40)\nOla que va y vuelve, daña y empuja (16 bloques). Recarga 32 s.",
    "§lLluvia Sanadora§r (40)\nNube que cura aliados y daña enemigos debajo. Recarga 40 s.",
    "§b§lÁrbol: piso 1§r\n§8Los nodos pequeños dan +1% de poder de agua.§r\n\n§lHidratación§r\nTus curas dan regeneración 4 s (hasta 3 veces).\n\n§0— o —\n\n§lSegunda Ola§r\nCada hechizo de agua lanza una ola por el suelo que daña y empuja.",
    "§b§lÁrbol: piso 2§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lRayo de Burbujas§r: +10% poder.\n• §lPersistentes:§r a veces frena al enemigo\n• §lProtectoras:§r escudo de burbuja a aliados\n\n§lBolas de Agua§r: +5 bloques.\n• §lCorrientes Rápidas:§r disparas 2\n• §lEsferas Calmantes:§r +20% curación",
    "§b§lÁrbol: piso 2§r\n§8Pasiva. Rodar = la tecla de esquivar.§r\n\n§lNiebla Calmante§r\nAl rodar: 50% de dejar niebla que quita efectos malos.\n\n§0— o —\n\n§lAmerizaje§r\nAl rodar empujas a los enemigos cercanos.",
    "§b§lÁrbol: piso 3§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lAgua de Manantial§r: +10% poder.\n• §lBendita:§r quita un efecto malo; más daño a no muertos\n• §lBurbujeante:§r deja un área que daña\n\n§lHidrorrayo§r: 2 descargas más.\n• §lEscaldadura:§r quema y debilita al enemigo\n• §lAlta Presión:§r 20% de aturdir",
    "§b§lÁrbol: piso 3§r\n§8Pasiva.§r\n\n§lFlujo Sereno§r\nTus golpes y curas de agua a veces bajan tus recargas un 20%.\n\n§0— o —\n\n§lTorrente§r\nCon menos de 30% de vida: más poder, crítico y velocidad 20 s.",
    "§b§lÁrbol: piso 4§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lLluvia Sanadora§r: dura 5 s más.\n• §lAguacero:§r la nube dura 15 s más\n• §lPurificadora:§r quita efectos malos\n\n§lMaremoto§r: +10% poder.\n• §lMarea Infinita:§r cada golpe baja su recarga 1 s\n• §lCreciente:§r llega 10 bloques más",
    "§b§lSuerte en los jefes§r\n\nEl botín es §lcompartido§r: cae una vez para todo el grupo.\n\nLos jefes hito y los del Nether y el End pueden soltar un arma brillante de cualquier clase. Repitan jefes e intercambien.",
    "§b§lBuilds§r\n\n§lSanador§r\nHidratación, Burbujas Protectoras, Niebla Calmante, Agua Bendita, Flujo Sereno, Aguacero.\n\n§lOleaje§r (daño)\nSegunda Ola, Corrientes Rápidas, Amerizaje, Escaldadura, Torrente, Marea Infinita."
  ] },
  mago_fuego: { titulo: "Guía del Mago de Fuego", paginas: [
    "§6§lGuía del Mago de Fuego§r\n\nDaño puro: quemas grupos enteros desde lejos. Tu arma es el §lbastón de mago§r.\n\n§81. Lo básico\n2. Hechizos del libro\n3. Árbol de habilidades\n4. Builds",
    "§6§lLo básico§r\n\n§lHechizos:§r se aprenden en la §lMesa de vinculación§r con el libro de la clase, lapislázuli y niveles. Pon estanterías alrededor, como en la mesa de encantar: sin ellas solo salen los básicos.",
    "§6§lCómo se usan§r\n\nCon bastón de mago en la mano y el libro equipado sale la barra de hechizos:\n\n§l• Clic derecho:§r el primero\n§l• Teclas 1-9:§r los demás\n§l• Alt:§r usar la barra normal\n\nCon armas de otra clase pegas un 60% menos.",
    "§6§lEl árbol§r\n\n§lNo te da hechizos nuevos.§r Mejora los que ya aprendiste y añade pasivas (efectos automáticos).\n\nEn cada piso hay dos opciones: §lsolo puedes elegir una§r. La mejora de un hechizo solo sirve si lo tienes en el libro.",
    "§6§lHechizos del libro§r\n\n§8Entre paréntesis: nivel que pide la mesa.§r\n\n§lProyectil Ígneo§r (10)\nSaeta de fuego que quema (64 bloques). Recarga 2 s.",
    "§lAliento de Fuego§r (20)\nLlamas delante de ti cada segundo mientras lo mantienes. Recarga 10 s.\n\n§lCorte de Fuego§r (20)\nOla ancha de llamas; mantenlo para que crezca. Recarga 8 s.",
    "§lAtronach de Llamas§r (20)\nInvocas un aliado de fuego un rato. Recarga 30 s.\n\n§lMeteoro§r (30)\nMeteoritos sobre el objetivo, daño en área (32 bloques). Recarga 10 s.",
    "§lTormenta de Fuego§r (30)\nQuemas todo a tu alrededor cada segundo. Recarga 20 s.\n\n§lHidra de Fuego§r (40)\nCabezas de hidra que atacan a los cercanos. Recarga 30 s.",
    "§lMuro de Llamas§r (40)\nMuro de fuego que quema a quien lo cruza. Recarga 24 s.",
    "§6§lÁrbol: piso 1§r\n§8Los nodos pequeños dan +1% de poder de fuego.§r\n\n§lImpacto Ardiente§r\nTus hechizos de fuego: 20% de aturdir 2 s.\n\n§0— o —\n\n§lLlamas Abrasadoras§r\nTus hechizos de fuego: 50% de que el enemigo reciba más daño de fuego.",
    "§6§lÁrbol: piso 2§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lCorte de Fuego§r: +5 bloques.\n• §lOla tras Ola:§r cada golpe baja su recarga 1 s\n• §lColosal:§r 33% más grande\n\n§lAliento de Fuego§r: +5% crítico.\n• §lLanzallamas:§r +2 de alcance\n• §lExplosivo:§r 10% de que el enemigo explote",
    "§6§lÁrbol: piso 2§r\n§8Pasiva. Rodar = la tecla de esquivar.§r\n\n§lVelocidad Ardiente§r\nAl rodar: 50% de correr más rápido 2 s.\n\n§0— o —\n\n§lTrampa de Llamas§r\nAl rodar dejas una trampa de fuego.",
    "§6§lÁrbol: piso 3§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lTormenta de Fuego§r: +10% poder.\n• §lFuriosa:§r 2 pulsos más y empuja\n• §lRemolino:§r atrae y frena a los enemigos\n\n§lMeteoro§r: recarga 2 s menor.\n• §lEstallido:§r deja el suelo ardiendo\n• §lLluvia:§r cae un meteoro más",
    "§6§lÁrbol: piso 3§r\n§8Pasiva.§r\n\n§lGuardia de Llamas§r\nTus hechizos a veces te dan un escudo que quema a quien te pega.\n\n§0— o —\n\n§lErupción§r\nAl recibir daño: 50% de una gran explosión a tu alrededor.",
    "§6§lÁrbol: piso 4§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lHidra de Fuego§r: dura 5 s más.\n• §lAncestral:§r dura 15 s más\n• §lCría:§r una cabeza más\n\n§lMuro de Llamas§r: dura 2 s más.\n• §lCurativas:§r el muro cura al grupo\n• §lGran Muro:§r 2 columnas más",
    "§6§lSuerte en los jefes§r\n\nEl botín es §lcompartido§r: cae una vez para todo el grupo.\n\nLos jefes hito y los del Nether y el End pueden soltar un arma brillante de cualquier clase. Repitan jefes e intercambien.",
    "§6§lBuilds§r\n\n§lArtillero§r (de lejos)\nLlamas Abrasadoras, Corte Colosal, Velocidad Ardiente, Lluvia de Meteoros, Guardia de Llamas, Cría de Hidra.\n\n§lInferno§r (de cerca)\nImpacto Ardiente, Lanzallamas, Trampa, Tormenta Furiosa, Erupción, Gran Muro."
  ] },
  witcher_senales: { titulo: "Guía del Witcher: Señales", paginas: [
    "§3§lGuía del Witcher: Señales§r\n\nCazador de monstruos que pelea con espada y magia (las Señales). Tu arma es la §lespada de witcher§r.\n\n§81. Lo básico\n2. Hechizos del libro\n3. Árbol de habilidades\n4. Builds",
    "§3§lLo básico§r\n\n§lHechizos:§r se aprenden en la §lMesa de vinculación§r con el libro de la clase, lapislázuli y niveles. Pon estanterías alrededor, como en la mesa de encantar: sin ellas solo salen los básicos.",
    "§3§lCómo se usan§r\n\nCon espada de witcher en la mano y el libro equipado sale la barra de hechizos:\n\n§l• Clic derecho:§r el primero\n§l• Teclas 1-9:§r los demás\n§l• Alt:§r usar la barra normal\n\nCon armas de otra clase pegas un 60% menos.",
    "§3§lEl árbol§r\n\n§lNo te da hechizos nuevos.§r Mejora los que ya aprendiste y añade pasivas (efectos automáticos).\n\nEn cada piso hay dos opciones: §lsolo puedes elegir una§r. La mejora de un hechizo solo sirve si lo tienes en el libro.",
    "§3§lHechizos del libro§r\n\n§8Entre paréntesis: nivel que pide la mesa.§r\n\n§lAard§r (10)\nEmpuje mágico que daña y aleja a los cercanos. Recarga 8 s.",
    "§lIgni§r (10)\nChorro de fuego corto que quema. Recarga 8 s.\n\n§lAxii§r (20)\nHechizas al objetivo: deja de atacar un instante y recibe más daño. Recarga 20 s.",
    "§lQuen§r (20)\nEscudo que absorbe daño 24 s. Recarga 24 s.\n\n§lYrden§r (20)\nCírculo en el suelo que frena a los enemigos dentro. Recarga 15 s.",
    "§lBarrido Aard§r (30)\nAard en 360° a tu alrededor. Recarga 15 s.\n\n§lChorro Igni§r (30)\nIgni más concentrado y fuerte. Recarga 12 s.",
    "§lQuen Activo§r (40)\nEscudo que además te cura. Recarga 36 s.\n\n§lMarioneta Axii§r (40)\nEl enemigo pelea de tu lado 2 s y pega más. Recarga 25 s.",
    "§lTrampa Yrden§r (40)\nTrampa que daña y frena a quien entra. Recarga 35 s.",
    "§3§lÁrbol: piso 1§r\n§8Los nodos pequeños dan un poco más de poder.§r\n\n§lGlifos de Atadura§r\nYrden a un no muerto: 25% de aturdirlo 3 s.\n\n§0— o —\n\n§lGlifos Sobrecargados§r\nEl círculo de Yrden también daña.",
    "§3§lÁrbol: piso 2§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lIgni§r: +5% crítico.\n• §lArmadura Fundida:§r baja la armadura\n• §lCombustión:§r el fuego se propaga\n\n§lAard§r: +10% poder.\n• §lLargo Alcance:§r llega más lejos\n• §lOnda de Choque:§r 15% de aturdir 3 s",
    "§3§lÁrbol: piso 2§r\n§8Pasiva. Rodar = la tecla de esquivar.§r\n\n§lVoltereta Yrden§r\nAl rodar: 20% de poner un círculo de Yrden.\n\n§0— o —\n\n§lVoltereta Igni§r\nAl rodar lanzas un Igni en 360°.",
    "§3§lÁrbol: piso 3§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lQuen§r: recarga 2 s menor.\n• §lExplosivo:§r empuja a quien te pega\n• §lDescarga:§r devuelve daño\n\n§lAxii§r: dura 1 s más.\n• §lVínculo:§r 25% de afectar a los de al lado\n• §lLetargo:§r además los frena",
    "§3§lÁrbol: piso 3§r\n§8Pasiva.§r\n\n§lEscuela del Grifo§r\nLanzar una Señal baja a la mitad las recargas de las demás.\n\n§0— o —\n\n§lEscuela del Lobo§r\nTras una Señal, tus espadazos hacen daño mágico extra 8 s.",
    "§3§lÁrbol: piso 4§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lChorro Igni§r: +5% crítico.\n• §lPiromaníaco:§r más daño crítico de Igni\n• §lChorros:§r Igni frena 3 s\n\n§lBarrido Aard§r: +1 bloque.\n• §lCongelación:§r daño de hielo y puede congelar\n• §lTorbellino:§r empuja más, más crítico",
    "§3§lSuerte en los jefes§r\n\nEl botín es §lcompartido§r: cae una vez para todo el grupo.\n\nLos jefes hito y los del Nether y el End pueden soltar un arma brillante de cualquier clase. Repitan jefes e intercambien.",
    "§3§lBuilds§r\n\n§lBrujo§r (Señales)\nGlifos Sobrecargados, Combustión, Voltereta Igni, Descarga, Escuela del Grifo, Piromaníaco.\n\n§lEspadachín§r (espada + Señales)\nGlifos de Atadura, Onda de Choque, Voltereta Yrden, Letargo, Escuela del Lobo, Congelación."
  ] },
  witcher_esgrima: { titulo: "Guía del Witcher: Esgrima", paginas: [
    "§7§lGuía del Witcher: Esgrima§r\n\nCazador de monstruos centrado en la espada: combos, críticos y aguante. Tu arma es la §lespada de witcher§r.\n\n§81. Lo básico\n2. Hechizos del libro\n3. Árbol de habilidades\n4. Builds",
    "§7§lLo básico§r\n\n§lHechizos:§r se aprenden en la §lMesa de vinculación§r con el libro de la clase, lapislázuli y niveles. Pon estanterías alrededor, como en la mesa de encantar: sin ellas solo salen los básicos.",
    "§7§lCómo se usan§r\n\nCon espada de witcher en la mano y el libro equipado sale la barra de hechizos:\n\n§l• Clic derecho:§r el primero\n§l• Teclas 1-9:§r los demás\n§l• Alt:§r usar la barra normal\n\nCon armas de otra clase pegas un 60% menos.",
    "§7§lEl árbol§r\n\n§lNo te da hechizos nuevos.§r Mejora los que ya aprendiste y añade pasivas (efectos automáticos).\n\nEn cada piso hay dos opciones: §lsolo puedes elegir una§r. La mejora de un hechizo solo sirve si lo tienes en el libro.",
    "§7§lHechizos del libro§r\n\n§8Entre paréntesis: nivel que pide la mesa.§r\n\n§lAtaque Fuerte§r (20)\nDos golpes pesados. Recarga 8 s.",
    "§lAtaque Rápido§r (20)\nVarios golpes rápidos con un pequeño impulso. Recarga 8 s.\n\n§lSentidos de Witcher§r (30)\nHace brillar a los enemigos cercanos (16 bloques) y los expone: tus críticos les pegan más 6 s. Recarga 25 s.",
    "§lTrance de Batalla§r (30)\nMás daño de ataque 5 s. Recarga 30 s.\n\n§lDesgarrar§r (40)\nGolpe hacia abajo enorme que rompe escudos; mantenlo para más daño. Recarga 22 s.",
    "§lRemolino§r (40)\nGiras golpeando a todos alrededor y bloqueas flechas. Recarga 30 s.",
    "§7§lÁrbol: piso 1§r\n§8Los nodos pequeños dan un poco más de daño.§r\n\n§lGolpes Paralizantes§r\nTus golpes: 25% de hacer sangrar (hasta 5).\n\n§0— o —\n\n§lRomper Armadura§r\nTus golpes: 25% de bajar la armadura del enemigo.",
    "§7§lÁrbol: piso 2§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lAtaque Rápido§r: +5% crítico.\n• §lPrecisos:§r +8% crítico\n• §lMemoria Muscular:§r más velocidad de ataque\n\n§lAtaque Fuerte§r: +10% poder.\n• §lAplastantes:§r más daño crítico\n• §lEntrenamiento:§r más daño de ataque",
    "§7§lÁrbol: piso 2§r\n§8Pasiva. Rodar = la tecla de esquivar.§r\n\n§lJuego de Pies§r\nAl rodar: 30% de más evasión y velocidad 5 s.\n\n§0— o —\n\n§lTorrente de Ira§r\nAl rodar: 10% de adrenalina y más daño 5 s.",
    "§7§lÁrbol: piso 3§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lSentidos§r: +3 bloques.\n• §lExperto en Monstruos:§r los expuestos reciben cada vez más\n• §lConocimiento:§r recibes menos de los expuestos\n\n§lTrance§r: recarga 3 s menor.\n• §lDeterminación:§r recibes menos daño\n• §lInmortal:§r bajo 20% de vida te curas la mitad",
    "§7§lÁrbol: piso 3§r\n§8Pasiva.§r\n\n§lEscuela del Gato§r\nMás daño a enemigos con efectos malos, sobre todo si tienen poca vida.\n\n§0— o —\n\n§lEscuela del Oso§r\nAl recibir daño, recibes menos 5 s.",
    "§7§lÁrbol: piso 4§r\n§8Hechizo: elige uno y luego una mejora.§r\n\n§lRemolino§r: +10% crítico.\n• §lManos Ágiles:§r 3 giros más\n• §lCortador Preciso:§r daño según vida máxima\n\n§lDesgarrar§r: +10% poder.\n• §lGolpe Pesado:§r 25% de aturdir 3 s\n• §lTajo Devastador:§r mucho más daño crítico",
    "§7§lSuerte en los jefes§r\n\nEl botín es §lcompartido§r: cae una vez para todo el grupo.\n\nLos jefes hito y los del Nether y el End pueden soltar un arma brillante de cualquier clase. Repitan jefes e intercambien.",
    "§7§lBuilds§r\n\n§lCazador§r (críticos)\nGolpes Paralizantes, Ataque Rápido, Juego de Pies, Experto en Monstruos, Escuela del Gato, Remolino.\n\n§lOso§r (aguante)\nRomper Armadura, Ataque Fuerte, Torrente de Ira, Inmortal, Escuela del Oso, Desgarrar."
  ] },
  // FIN GUIAS GENERADAS
  forcemaster: { titulo: 'Guía del Forcemaster', paginas: [
    '§5§lGuía del Forcemaster§r\n\nPeleas a puñetazos con poder arcano. Tu arma son los §lpuños§r.\n\n§81. Lo básico\n2. Desborde Arcano\n3. Hechizos del libro\n4. Árbol de habilidades\n5. Builds',
    '§5§lLo básico§r\n\n§lHechizos:§r se aprenden en la §lMesa de vinculación§r con el libro de la clase, lapislázuli y niveles. Pon estanterías alrededor, como en la mesa de encantar: sin ellas solo salen los básicos.',
    '§5§lCómo se usan§r\n\nCon puños en la mano y el libro equipado sale la barra de hechizos:\n\n§l• Clic derecho:§r el primero\n§l• Teclas 1-9:§r los demás\n§l• Alt:§r usar la barra normal\n\nCon armas de otra clase pegas un 60% menos.',
    '§5§lRitmo de combate§r\n§8Pasiva: solo con puños en la mano.§r\n\n§l• Al golpear:§r corres más 2 s y el enemigo va lento 1,5 s (los jefes no).\n§l• Guardia:§r tras 4 golpes seguidos, el próximo golpe te hace la mitad. Recarga 8 s.\n\nPega, sal y vuelve a entrar.',
    '§5§lEl árbol§r\n\n§lNo te da hechizos nuevos.§r Mejora los que ya aprendiste y añade pasivas (efectos automáticos).\n\nEn cada piso hay dos opciones: §lsolo puedes elegir una§r. La mejora de un hechizo solo sirve si lo tienes en el libro.',
    '§5§lDesborde Arcano§r\n\nCargas de poder (se ven como efecto). Cada carga te da más poder arcano.\n\n§lLas ganas con:§r Esfera Nen y los puños únicos.\n§lLas gastan:§r Mano Sónica y Asalraalaikum.\n\nAcumula y luego descarga.',
    '§5§lHechizos del libro§r\n\n§8Entre paréntesis: nivel que pide la mesa.§r\n\n§lMano de Piedra§r (20)\nTe refuerza: +25% de daño de ataque y cada golpe tiene 25% de §laturdir§r. Recarga 20 s.',
    '§lBaraqijal Esna§r (20)\nRayo a distancia (26 bloques). Deja §lLuz de Baraqijal§r 9 s: el enemigo pega menos, se defiende peor y recibe daño con el tiempo. Se acumula. Recarga 5 s.\n\n§lAplastamiento de Belial§r (30)\nEmbistes hacia delante golpeando todo lo que hay en tu camino. Recarga 20 s.',
    '§lEsfera Nen§r (30)\n§lMantén pulsado§r para cargar (hasta 2,5 s): más carga, más lejos y más daño. Atraviesa enemigos y te da Desborde Arcano. Recarga 22 s.\n\n§lMano Sónica§r (40)\n5 puñetazos rapidísimos delante tuyo. Gasta Desborde. Recarga 28 s.',
    '§lAsalraalaikum§r (40)\nCargas 0,75 s y sueltas un puñetazo enorme (triple de tu poder) que empuja lejos. Gasta Desborde y mucha hambre. Recarga 30 s.\n\n§lEstallido§r §8(solo puños únicos)§r\nMantén pulsado: onda a tu alrededor que lanza a los enemigos por los aires.',
    '§5§lÁrbol: piso 1§r\n\n§8Los nodos pequeños dan un poco más de daño de puño según tu poder arcano.§r\n\n§lPuños de Sangre§r\nTus golpes tienen 40% de causar §lsangrado§r (hasta 3 veces).\n\n§0— o —\n\n§lLiberación de Fuerza§r\nAl dañar con hechizos, 25% de ganar algo de velocidad de lanzamiento y crítico (hasta 5 veces).',
    '§5§lÁrbol: piso 2§r\n§8Pasiva. Rodar = la tecla de esquivar.§r\n\n§lPuños Voladores§r\nAl rodar: +10% velocidad de ataque 5 s.\n\n§0— o —\n\n§lMente Serena§r\nAl rodar: 50% de bajar un 25% las recargas de tus hechizos.',
    '§5§lÁrbol: piso 2§r\n§8Hechizo: elige una rama y luego una mejora.§r\n\n§lMano de Piedra§r: dura 2 s más.\n• §lAstillas:§r tus golpes 25% de dañar en área\n• §lSuelo:§r al lanzarla, daño a tu alrededor\n\n§lBaraqijal Esna§r: +10% poder.\n• §lIra:§r la Luz dura 3 s más\n• §lLuz Penetrante:§r atraviesa 2 enemigos',
    '§5§lÁrbol: piso 3§r\n§8Pasiva.§r\n\n§lTenacidad de Sury§r\nSi te pegan con menos de 30% de vida: +20% velocidad de ataque y movimiento e inmune a efectos malos 5 s. Cada 40 s.\n\n§0— o —\n\n§lGracia de Sury§r\nAl lanzar un hechizo: +20% poder arcano y velocidad de lanzamiento. Cada 60 s.',
    '§5§lÁrbol: piso 3§r\n§8Hechizo.§r\n\n§lAplastamiento de Belial§r: +5% crítico.\n• §lGancho:§r 25% de lanzar al aire\n• §lAlcance:§r +1,5 bloques\n\n§lEsfera Nen§r: +5% crítico.\n• §lMaestría:§r +15% daño crítico\n• §lDisparo Continuo:§r 20% de soltar otra esfera gratis',
    '§5§lÁrbol: piso 4§r\n§8Hechizo.§r\n\n§lMano Sónica§r: +10% poder.\n• §lConcentradas:§r al lanzarla, +10% daño de ataque 8 s\n• §lRápidas:§r recarga 6 s menor\n\n§lAsalraalaikum§r: +5% crítico.\n• §lPoderoso:§r +20% daño\n• §lRegeneración:§r si matas con él, te curas',
    '§5§lPuños únicos§r §8(escalón 4)§r\n\nHay 6: dos únicos, Dragón, Guardián, Wither y Glacial.\n\n§lHerrería:§r cristal pulido + puño de netherite + placa épica. Cada puño pide un cristal distinto.\n\n§cEvolucionar borra los encantamientos.',
    '§5§lSuerte en los jefes§r\n\nEl botín es §lcompartido§r: cae una vez para todo el grupo.\n\nLos jefes hito y los del Nether y el End pueden soltar un arma brillante de cualquier clase. Repitan jefes e intercambien.',
    '§5§lBuilds§r\n\n§lPeleador§r (cuerpo a cuerpo)\nPuños de Sangre, Puños Voladores, Mano de Piedra, Tenacidad, Belial, Mano Sónica.\n\n§lMonje arcano§r (hechizos)\nLiberación de Fuerza, Mente Serena, Baraqijal, Gracia, Esfera Nen, Asalraalaikum.'
  ] }
}

var RAMAS = { rinftzrm9ta3baw4: 'mago_arcano', '859rwa4j1tbw2qs7': 'mago_fuego', apwqaumpk4dhakie: 'mago_escarcha',
  b7p70wd9hp5bh4ae: 'elemental_agua', r7vtgvr1ujnnv2od: 'elemental_tierra', '8aixa7er1htsbd9a': 'elemental_aire',
  tvtz23s3v64ynpny: 'witcher_senales', k2id91ozlf7q3tob: 'witcher_esgrima',
  vlk9z73h53bx2if3: 'arquero_arquero', nbd4thedgpfpztaj: 'arquero_tirador', cmrh2mlkna5uqfog: 'arquero_tundra', '5ubm74e5m5vhz773': 'arquero_guerra' }
var SkillsAPI = Java.loadClass('net.puffish.skillsmod.api.SkillsAPI')
var CAT = new (Java.loadClass('net.minecraft.resources.ResourceLocation'))('skill_tree_rpgs', 'class_skills')

// Clases con ramas: la guía depende de qué raíz del árbol desbloqueó en el altar.
function claveGuia(p) {
  var clase = global.kpClaseDe ? global.kpClaseDe(p) : null
  if (!clase || GUIAS[clase]) return clase
  var cat = SkillsAPI.getCategory(CAT).orElse(null)
  if (!cat) return clase
  var it = cat.streamUnlockedSkills(p).iterator()
  while (it.hasNext()) { var r = RAMAS[String(it.next().getId())]; if (r) return r }
  return clase
}

function libro(clase) {
  var g = GUIAS[clase]
  return Item.of('minecraft:written_book', { title: g.titulo, author: 'KP', pages: g.paginas.map(t => JSON.stringify({ text: t })) })
}

// p.give con este libro no llegaba al inventario: se da con /give y el NBT en texto.
function dar(p, clase) {
  p.getServer().runCommandSilent('give ' + p.username + ' minecraft:written_book' + libro(clase).nbt)
}

PlayerEvents.tick(event => {
  var p = event.player
  if (p.getServer().getTickCount() % 40 != 0 || !global.kpClaseDe) return
  var clase = claveGuia(p)
  if (!clase || !GUIAS[clase] || p.persistentData.getString('kp_guia') == clase) return
  p.persistentData.putString('kp_guia', clase)
  dar(p, clase)
  p.tell(Text.of('Recibiste la ' + GUIAS[clase].titulo + ': explica cada hechizo y cada opción del árbol.').gold())
})

ServerEvents.commandRegistry(event => {
  var C = event.commands
  event.register(C.literal('kpguia').executes(ctx => {
    var p = ctx.source.player
    var clase = claveGuia(p)
    if (!clase) { p.tell(Text.of('Primero elige tu clase en un altar del santuario.').red()); return 0 }
    if (!GUIAS[clase]) { p.tell(Text.of('La guía de tu clase todavía no está escrita.').gray()); return 0 }
    dar(p, clase)
    return 1
  }))
  // Para probar guías sin tener la clase: /kpguiade forcemaster
  Object.keys(GUIAS).forEach(c => event.register(C.literal('kpguiade').requires(s => s.hasPermission(2)).then(C.literal(c).executes(ctx => {
    var p = ctx.source.player
    console.info('kpguiade ' + p.username + ' clase=' + (global.kpClaseDe ? global.kpClaseDe(p) : 'sin api'))
    dar(p, c)
    return 1
  }))))
})
})()
