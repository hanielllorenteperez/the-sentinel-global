# 🤖 ESTADO-BOT — la memoria del bot (léela SIEMPRE antes de empezar)

Este archivo es la memoria de The Sentinel Global entre una ejecución y otra.
- La **fábrica** (GitHub Actions) apunta sola abajo el resultado de cada noticia en "Diario de la fábrica".
- El **guionista** (Claude en la nube) apunta sus lecciones en "Diario del guionista".
- Arriba, en "Lecciones aprendidas", quedan las reglas que salieron de errores. **No repetirlos.**
- La libreta técnica de cada noticia (qué está montado / subido) está en `noticias/<id>/estado.json`.

## Lecciones aprendidas (no repetir)
- 2026-11-21 · Los secretos de GitHub se pegan SIN comillas (con comillas → `invalid_client`).
- 2026-11-21 · El proyecto de Google Cloud necesita la "YouTube Data API v3" HABILITADA (si no → error 403).
- 2026-11-21 · YouTube deja unas 6 subidas al día por API (3 largos + 3 Shorts). Si se pasa, la libreta lo deja pendiente.
- 2026-11-21 · Pexels pausó las claves nuevas → los clips salen de Pixabay. Búsquedas concretas en inglés funcionan mejor.
- 2026-11-21 · Vídeos de más de 5 minutos, estilo intriga/suspenso; máx. 1 foto por cada 6 clips (reglas de Haniel).
- 2026-11-21 · No hacer push de nada fuera de `noticias/<id>/` y `ESTADO-BOT.md` (el resto del repo lo toca solo Haniel/Claude local).

- 2026-12-02 · Haniel (cambia la regla de variedad del 22/11): lo que más vistas da es el MISTERIO QUE SE VE. 2 de cada 3 vídeos de misterio visual (rotando grupos); dinero/empresas/tecnología máx. 1 de cada 10 (ver RECETA-GUION.md §0b).

## Temas ya publicados (no repetir)
- 2026-11-21 · Fiona, la hipopótama (prueba, no se sube) · [naturaleza]
- 2026-11-21 · ¿Un pterodáctilo en México? · [naturaleza]
- 2026-11-21 · El camello vampiro · [naturaleza]
- 2026-11-22 · El corzo «unicornio» de Estonia (Saaremaa) · [naturaleza]
- 2026-11-22 · Insecto sin alas junto a un glaciar de la isla Navarino (Chile) · [naturaleza]
- 2026-11-22 · Welopōʻai: sistema de tres estrellas a 28 años luz «que no debería existir» · [espacio]
- 2026-11-23 · Ciberataque a 178 webs (BBC, CNN, Zoom, HSBC, IKEA) vía Optimizely · [hackeos]
- 2026-11-23 · Marc Márquez, décimo título mundial (remontada de 102 puntos, Portimão) · [deportes]
- 2026-11-24 · Anthropic: OPI récord de 81.300 M$ en el Nasdaq (ANT) · [dinero/bolsa]
- 2026-11-24 · GTA VI: récord de ventas (32,5 M copias, 3.790 M$ en 24 h), nota 99 vs 5,6 y caída de Take-Two en bolsa · [videojuegos]
- 2026-11-25 · Ueno Bank (Paraguay): colapso, renuncia de Peña, fondos del IPS · [dinero/crimen]
- 2026-11-25 · Google vende sus chips TPU a sus rivales (Apple, Meta, Anthropic) y reta a Nvidia · [tecnología/IA]
- 2026-11-26 · Final Libertadores Estudiantes–Palmeiras (28 nov, Centenario) y la revancha de 1968 · [deportes]
- 2026-11-26 · Bitcoin cae hacia los 60.000 (−50 % desde el máximo de 126.080; liquidaciones, ETF, miedo extremo) · [dinero/cripto]
- 2026-11-26 · FIFA confirma ciberataque (Handsome Boy Hacking Club, 12 GB, suplantación de identidad) · [hackeos]
- 2026-11-27 · Captura del «Chapo Isidro» (Guasave, Sinaloa), juicio en México vs extradición a EE. UU. · [crimen]
- 2026-11-27 · Jensen Huang renuncia a Nvidia (12 nov) y vuelve (23 nov): acción +31 % en un día · [tecnología/dinero]
- 2026-11-27 · FCC autoriza a SpaceX hasta un millón de satélites (Starmind, centros de datos en órbita), críticas de Amazon/astrónomos/Earthjustice · [espacio/tecnología]
- 2026-11-28 · Black Friday: tiendas falsas con IA (Gen/Norton 526.000 dominios, Check Point, INCIBE 4.600) y la señal de la prisa · [estafas/crimen]
- 2026-11-29 · Oro del Banco Central de Argentina en Londres (informe AGN, 1.000 barras, BIS, riesgo de embargo, pérdida 1.023 M$ vs +2.505 M$ del BCRA) · [dinero/política económica]
- 2026-11-28 · Chips Nvidia Blackwell prohibidos hallados en centro de datos de Shanghái (Bloomberg 27 nov, Megaspeed/Alice Huang, préstamo con garantía) · [tecnología/geopolítica]
- 2026-11-29 · Naufragio del Med Emre (7.000 t de gasóleo, Ibiza→Cartagena, recurso de Murcia) · [accidentes/medio ambiente]
- 2026-11-29 · «El cuerpo» (The Body) de Netflix: petición de CitizenGO (+100.000 firmas) vs éxito mundial (5,1 M visualizaciones) · [cine/series]
- 2026-11-29 · Palmeiras campeón de la Libertadores (1-0 a Estudiantes, gol de Ramón Sosa, Centenario; eco de la final de 1968) · [deportes]
- 2026-11-30 · «¿Cómo robo una Hilux?»: consulta a Meta AI (WhatsApp) que delató una banda de robo de camionetas en Buenos Aires (6 procesados) · [crimen/tecnología]
- 2026-11-30 · Rumor de que una IA rompió el cifrado RSA (Aaronson, Musk, 21 criptógrafos forman el CIRG, Coinbase, Bitcoin no usa RSA) · [hackeos/ciberseguridad]
- 2026-11-30 · Primer astronauta extranjero (Zeeshan Ali, Pakistán) en la estación china Tiangong: despegue Shenzhou-24 (25 nov) y regreso en Shenzhou-23 (30 nov) · [espacio]
- 2026-12-01 · Cyber Monday 2026: 15.000 M$ en un día (Adobe: 8.700 M$ a las 5 pm, Viernes Negro 13.100 M$, previsión 15.200-15.700 M$ vs 14.250 M$ de 2025, pagar después, IA +88 %, precios) · [dinero/consumo]
- 2026-12-01 · Fuga de Rebecca Taylor (reclusa embarazada, Whataburger de Albuquerque, 25-29 nov; recapturada, 3 cargos nuevos) · [crimen]
- 2026-12-02 · Muere Warren Buffett a los 96 años (Berkshire, 10.000 $ de 1964 → 697 M$, fortuna ~160.000 M$, 66.000 M$ donados, cuatro fundaciones) · [dinero/bolsa]
- 2026-12-02 · Jensen Huang declara 11-12 h ante dos comités del Congreso (Alice Huang/Megaspeed, ~10.000 M$ en compras, «no recuerdo», «ceguera deliberada» de Mast, Moolenaar) · [tecnología/geopolítica]
- 2026-12-02 · El Spark azul del puente peatonal de Bogotá reaparece en Yopal con el conductor esposado (video 20 jul, inmovilizado en Cajicá 30 jul, licencia, comparendos, quién conducía) · [crimen/viral]
- 2026-12-03 · El Webb mide CW-LRD-z10, el «pequeño punto rojo» más lejano (z=10,36, ~450 M de años tras el Big Bang; ¿agujero negro bebé o estrella supermasiva?; espectro MIRI en 2027) · [espacio y ciencia]
- 2026-12-03 · 390 cráneos humanos y 22 de caballo bajo el anfiteatro romano de Cartagena (Qart Hadast, Escipión 209 a. C. solo hipótesis, Noguera, antropóloga María Haber) · [arqueología/virales]
- 2026-12-03 · Cryptothele dorotabo: la araña «fantasma de barro» de Phuket (ZooKeys 26 nov, nombre de un espíritu japonés de barro de un solo ojo, camuflaje solo hipótesis) · [naturaleza]
- 2026-12-04 · «Medusa» fotografiada junto a un arcoíris en Anchorage (Sara Jane Osborn, 15 jun 2026; viral en Reddit en noviembre; cometa pulpo vs globos; vídeo de Irak y AARO sept. 2025: «compatible con globos»; sin conclusión oficial sobre Alaska) · [virales/misterio]
- 2026-12-04 · Asteroide 1998 KY26: se acelera más de lo que la gravedad explica (luz solar/NASA vs cometa oscuro/Georgia Tech vs hipótesis de Loeb: sonda soviética Phobos 1; Isaacman: «asteroide»; JAXA abandonaría Hayabusa2 2031 según informes) · [espacio y ciencia]
- 2026-12-04 · Luz que desaparece tras el Popocatépetl (@webcamsdemexico, 1 dic 20:58; explicaciones previas: avión 2012, Campion/UNAM, satélites, cohete Larga Marcha; sin explicación oficial) · [virales/misterio]
- 2026-12-05 · Hintighernia edingerae: pterosaurio nuevo a partir de un cráneo de 1870 olvidado en un cajón del Museo Sedgwick (Cambridge); Rubi Pêgas, microtomografía del cerebro, homenaje a Tilly Edinger; origen europeo de los tapejáridos = hipótesis · [espacio y ciencia]
- 2026-12-05 · Tumbas reales mayas intactas de La Honradez y pozo ritual de Chochkitam (Petén, Guatemala; Proyecto Holmul, Estrada-Belli; comal, vínculos con Teotihuacán = hipótesis; «la entrada» de 378 según reportes) · [virales/arqueología]
- 2026-12-05 · Fata Morgana (86 m) clavado bajo el puente de Zuidhorn en la niebla (Groninga, 4 dic; cero heridos; patrón: «mala estimación»; puente de mesa cerrado 66 días por cables y reabierto 27 feb; segundo golpe; policía investiga) · [barcos/máquinas]
- 2026-12-06 · Rape abisal (Melanocetus johnsonii) grabado comiendo por primera vez (Marine Biodiversity, Eva Paulus/JCU, Namibia 2021, ~500 m; «abrir y succionar», dientes trampa; no cazó solo, condiciones no naturales; Tenerife feb 2025) · [naturaleza]

## Diario del guionista
<!-- 1–3 líneas por ejecución: fecha · noticia · lección nueva (si la hay) -->
- 2026-11-22 · Corzo «unicornio» de Estonia · WebFetch no resuelve la mayoría de dominios en la nube (solo WebSearch); las fuentes se contrastan con snippets. Día flojo de noticias: tema suave y verificable, sin inventar.
- 2026-11-22 · Insecto de glaciar en Navarino (Chile) · Búsqueda genérica de «viral hoy» sale vacía; mejor buscar «hallazgo insólito científicos» y contrastar con 3-4 medios. Contar 800+ palabras exige ~42 escenas de ~20 palabras.
- 2026-11-22 · Sistema triple Welopōʻai (28 años luz) · Búsqueda «científicos hallazgo misterioso noviembre 2026» en modo extended da buenos temas; el script generador en Python con comprobación de @palabras y de 3 tipos seguidos ahorra revisiones. WebFetch sigue sin resolver dominios.

- 2026-11-23 · Ciberataque Optimizely (178 webs) · Buscar «hackeo ciberataque hoy» y luego el nombre técnico (Optimizely, Scott Helme) da fuentes en español e inglés; cifras que no aparecen en 2+ fuentes (p. ej. 7.040 $ / 9 h) se descartan; WebFetch sigue sin resolver dominios.
- 2026-11-23 · Márquez décimo título (MotoGP) · Buscar «noticias más vistas hoy» da portadas; luego «<tema> campeón crónica» confirma con 4+ medios. Datos dudosos (operación de hombro, 8º/9º puesto) se omiten o se señalan como no aclarados. Para 800+ palabras con escenas de ~21 palabras bastan 39 escenas.

- 2026-11-24 · Anthropic, OPI récord · Buscar «<empresa> IPO priced/debut» y luego «prospectus loss» da cifras con 5+ medios; las valoraciones (1,5/1,8/2,1 billones) difieren por momento/dilución → se explican en un gráfico en vez de elegir una. Nota: el tema trata de la empresa creadora de Claude; se contó neutral y con aviso financiero.
- 2026-11-24 · GTA VI récord y polémica · Buscar «videojuego estreno récord OR polémica noticias esta semana» (modo extended) encontró el tema; las cifras difieren por fuente (Rockstar 3.790 M$ vs Sensor Tower 2.360 M$; 39 M son jugadores, no copias) → se cuentan atribuidas y sin elegir. Búsquedas con cifras exactas ya dichas dan «no encontrado»: mejor buscar el titular de Infobae/Reuters.
- 2026-11-25 · Caso Ueno Bank · Tema muy político con fechas/cifras discrepantes entre fuentes (516/355/700 M$; resolución 2 vs 3 nov; estado de la renuncia) → se atribuyen y se aclara «analizar no es imputar». Buscar «noticias más vistas hoy <fecha>» y mirar portadas de ABC Color/Infobae dio el tema.
- 2026-11-25 · Google TPU vs Nvidia · Las búsquedas «trending hoy» de tecnología devuelven agregadores sin fecha; hay que fijar fechas con una búsqueda del nombre técnico (TPU 8tx, 9 nov). Fecha de Nvidia/OpenAI Ohio es de agosto (no es noticia de hoy) → contextualizada. Proyecciones y reportes sin confirmar (OpenAI comprando TPU) se dicen como tales.
- 2026-11-26 · Final Libertadores (previa + final de 1968) · Noticia de «mañana»: se cuenta como previa sin inventar resultado. Datos de 1968 (2-1, 1-3, desempate 2-0 en el Centenario) contrastados en RSSSF/Wikipedia/Estadio Centenario; ojo con «datos históricos» recordados de memoria (descartadas frases sin fuente). Buscar «<tema> final previa árbitro horario» da varias fuentes.
- 2026-11-26 · Bitcoin cayendo a 60.000 · WebFetch sigue sin resolver dominios; resultados de «bitcoin hoy» mezclan 2024/2025/feb-2026 → solo usar cifras con fecha 2026 visible (13-15 nov) y atribuir el cierre del 23/25 nov a Investing.com (fuente única, dicho como tal). Búsqueda «Interpol 266 detenidos» descartada: una sola fuente.
- 2026-11-26 · Hackeo a la FIFA · Buscar «hackeo ciberataque filtración datos esta semana» (extended) dio el tema con 8+ medios. Cifras de los atacantes (12 GB) vs. FIFA (<0,1 %) se atribuyen por separado; LaLiga/Comisión Europea solo aparecían en un snippet → descartados. Cuidado: sin wiki:, todo clips genéricos para no usar logos.
- 2026-11-27 · Caso Chapo Isidro · Buscar «capturado detenido narco … noviembre 2026» (extended) dio el tema; cifras de muertos/detenidos difieren → no se citan; «92 entregados» y «vigilado desde 2022» son de un solo medio → atribuidos como reporte. Tono sobrio por violencia.
- 2026-11-27 · Jensen Huang / Nvidia · Buscar «<nombre> renuncia CEO» tras ver un snippet suelto confirmó la noticia con 8+ medios; las fechas difieren (12 vs 13 nov; Forbes pone 8 nov la investigación) → se usa 12 nov y «a principios de noviembre». Temas de vida personal: solo atribuidos al New York Times y dichos como no confirmados; presión de Trump/Casa Blanca y Wachtell, de una sola fuente → omitido o marcado «no confirmado».
- 2026-11-27 · SpaceX Starmind (FCC, 1 millón de satélites) · Buscar «último momento noticia viral hoy <fecha>» dio un resumen de Telemundo con el tema; luego «<tema> autoriza» en español e inglés dio 10+ medios. Plazos 2033/2035/2038/2040 son de la FCC; inicio del despliegue (2028 CBS vs finales de 2027 Reuters/Xataka) difiere → atribuido. Datos de una sola fuente (Q3 2027 Starship, Altman) omitidos. Sin wiki:.
- 2026-11-28 · Black Friday y tiendas falsas · Buscar «noticias más vistas hoy <fecha>» dio portadas flojas (tragedias, política); «inteligencia artificial polémica <fecha>» y luego el tema con «<tema> 2026 dominios» dio 4+ fuentes. Cifras de vendedores de seguridad miden registros, no víctimas → se dice en el guion; INCIBE 45.000 fraudes/18.000 anuncios, NordVPN 10.000 y «74 % con IA» son de una sola fuente → omitidos. Sin wiki:, sin logos de marcas.

- 2026-11-29 · Oro argentino en Londres · «noticias más vistas hoy <fecha>» da portadas (Perfil/Infobae); el titular de Perfil dio el tema y luego «<tema> AGN Bausili» confirmó con 8+ medios. Tema con fricción política: todo atribuido (AGN vs BCRA), «nadie ha embargado», denuncia ≠ prueba. Ubicación (Suiza/BIS vs Londres) difiere por medio → se explica como BIS titular + Banco de Inglaterra custodio, según AGN. WebFetch sigue sin resolver dominios.
- 2026-11-28 · Chips Nvidia en Shanghái · «tendencias hoy tech/AI <fecha>» dio resúmenes con el tema; «<tema> Alice Huang Megaspeed» confirmó con 8+ medios (Bloomberg, Engadget, TheNextWeb, Bloomberg Línea). Importes (96 M yuanes vs 186 M de garantía total) y «4 días para aprobar a Megaspeed» difieren/son de una fuente → atribuidos o marcados como reporte; Bloomberg NO prueba que Megaspeed enviara el equipo → dicho en el guion. No se conecta a Alice Huang con Jensen Huang. Sin wiki:.
- 2026-11-29 · Med Emre (barco volcado frente a Ibiza) · «noticias más vistas hoy <fecha>» dio la agenda de EFE/Infobae con el tema; luego «<tema> Cartagena Murcia recurso» confirmó con 8+ medios. Distancia (19/25 millas/40 km), hundido vs a flote y 7.000 t vs 8 M litros difieren → se dicen como tal; causa (tapas de lastre abiertas) solo hipótesis de Capitanía; disputa Murcia–Gobierno atribuida sin tomar partido; tono sobrio por el fallecido. WebFetch sigue sin resolver dominios. Sin wiki:.

- 2026-11-29 · «El cuerpo» Netflix · «noticias más vistas hoy» dio portadas políticas; «famosos cine series polémica viral esta semana» (extended) dio el tema con 10+ medios. Firmas (90k/100k/110k/120k) y puesto en el ranking (nº1 FlixPatrol vs nº3 semanal) difieren → atribuidos y mostrados como evolución; «petición creada el 5 nov» es de un medio → «según algunos medios»; no se confirma reparto (Riley Keough descartada). Tono neutral, sin tomar partido en religión. Sin wiki:.

- 2026-11-29 · Final Libertadores (resultado) · «noticias más vistas hoy» dio solo política (elecciones España 29N, evitada) y AFA/Toviggino (causa judicial, descartada por política); la secuela de un tema previo (final del 28) dio buena noticia nueva. Minuto del gol (52 vs 7' del 2.º T.) = mismo gol; Vitor Roque/Gimnasia/Muslera post-partido no confirmados → omitidos o atribuidos a prensa brasileña; Intercontinental (9 dic, Catar, 25 M$) de un reporte → atribuido. Sin wiki:.
- 2026-11-30 · Caso «¿Cómo robo una Hilux?» (Meta AI) · «noticias más vistas hoy» y «hackeo» dieron política/agenda y un caso viejo (feb 2026, SAT/INE, descartado); «última hora tecnología inteligencia artificial <fecha>» dio el tema vía Infobae y 6 medios argentinos confirmaron. «Seis detenidos» (titulares) vs «seis procesados, 3 con preventiva» (más preciso) → se usa procesados; qué respondió la IA no consta → se dice. WebFetch sigue sin resolver dominios (ellitoral.com).

- 2026-11-30 · Rumor IA vs cifrado RSA · «noticias más vistas hoy» dio portadas políticas; «última hora inteligencia artificial OR hackeo OR cripto <fecha>» (extended) dio el tema; el hackeo de Binance salió pero es de octubre (descartado por no ser reciente). Todo es rumor sin pruebas → se cuenta atribuido y se repite «no hay prueba pública»; no se confirma la relación de ningún individuo con el grupo CIRG salvo lo que dicen 2+ fuentes; datos de una sola fuente (papers de Google en GitHub, 25 nov) omitidos; NIST 2035 y «mil millones de veces más difícil» marcados como «según una fuente». Tema toca a Anthropic: neutral. WebFetch sigue sin resolver dominios.

- 2026-11-30 · Primer extranjero en Tiangong (Zeeshan Ali) · «noticias más vistas hoy» dio solo política (elecciones España 29N, evitada); una búsqueda «última hora tecnología OR espacio <fecha>» dio el tema vía Infobae/EFE y varios medios lo confirmaron. Candidata descartada: título de Antonelli (1 nov, no es de hoy) y rumor de muerte de Bronson Reed (sin confirmar). Duración (5 días vs una semana), nombres de la tripulación (Zhang Zhiyuan vs otro) y suplente (Daud) difieren → atribuido o señalado como no claro; experimentos solo según SUPARCO; lectura estratégica atribuida a The Wire/CNN. WebFetch sigue sin resolver dominios. Sin wiki:.

- 2026-12-01 · Cyber Monday récord (Adobe) · «noticias más vistas hoy» dio solo política (PSOE/PP, Pujol Ferrusola: una sola fuente → descartado) y la Copa Davis no se pudo confirmar; «Cyber Monday 2026 récord» dio 10+ medios. La cifra final del día aún no estaba publicada → se cuenta como previsión/parcial (8.700 M$ a las 5 pm) y se dice. Cifra «primera vez >1.000 M$ en pagar después» contradice a Adobe 2025 → omitida. WebFetch sigue sin resolver dominios; el buscador a veces devuelve «tus cifras» del prompt: contrastar con titulares.

- 2026-12-01 · Fuga de reclusa embarazada en Albuquerque · «noticias más vistas hoy <fecha>» dio la lista de Telemundo con el tema; «<nombre> Whataburger Albuquerque» en español e inglés confirmó con 8+ medios (CBS, NBC, Fox, NewsNation, KOAT). WebFetch sigue sin resolver dominios (Infobae, Telemundo). Datos que difieren (centro penitenciario Grants/Gallup, si el teniente iba dentro, quién dio la pista) se omiten o se atribuyen; salud del embarazo: «no se ha informado». Tema de Star Wars Starfighter descartado (tráiler de agosto, no es de hoy).
- 2026-12-02 · Muerte de Warren Buffett · «noticias más vistas hoy <fecha>» dio la portada con el tema (también dimisión de Sánchez y naufragio en Mauritania: descartados por política/tragedia); «<tema> Berkshire» en español e inglés confirmó con 10+ medios (Business Wire, CNBC, Fortune, Bloomberg). Fortuna (158 vs 160 mil M$), valor de Berkshire (1,1 vs 1,2 billones) y edad (una nota decía 93) difieren → se dicen; reacción en bolsa solo fuera de horario (−1,2 %); acciones restantes (182.140 clase A) y «cuatro fundaciones» son de medios financieros → atribuido. Causa y lugar de la muerte no constan. Tono sobrio. La fábrica usa `items` (no `lista`) en escenas lista. WebFetch sigue sin resolver dominios.
- 2026-12-02 · Declaración de Jensen Huang en el Congreso · «noticias más vistas hoy» dio portadas políticas (elecciones España, evitadas) y rumor de muerte de Michael Caine (sin confirmar, descartado); «última hora tecnología <fecha>» dio el tema vía EFE y 8+ medios (CNBC, CBS, Euronews, The Hill). Duración (11 vs casi 12 h) y fecha del Senado difieren → se dicen; relación personal solo atribuida a crónicas; sin cargos ni pruebas públicas → se repite «investigar no es condenar». WebFetch sigue sin resolver dominios. Sin wiki:.

- 2026-12-02 · Spark azul (Bogotá→Yopal) · «noticias más vistas hoy» dio portadas con D4vd (víctima menor, descartado) y política; «viral hoy famosos OR cine… polémica» (extended) dio el Spark azul vía El Heraldo y 6 medios colombianos lo confirmaron. Cifras de comparendos/multas difieren (35/24 M, 43/33 M, 4,5 M Infobae, 16 M El Tiempo, 13 en Yopal) y la placa se escribe de varias formas → se dicen como discrepancia; quién conducía no está probado → «investigar no es condenar». Yopal: hora/«evadir retén» solo según El Tiempo/Pulzo, atribuido. WebFetch sigue sin resolver dominios. Sin wiki:.

- 2026-12-03 · Webb y el punto rojo CW-LRD-z10 · «hallazgo insólito… » genérico devuelve noticias viejas; «científicos descubren extraño <…> <fecha>» (extended) dio titulares de hoy y luego «<tema> Webb red object 450 million years» en inglés confirmó con 8+ medios (Live Science, Cosmic Dawn Center, EurekAlert, arXiv). Nombre del autor (Tanaka/Tokio, de un solo medio) no confirmado → omitido; «candidato», no «confirmado»: los autores dicen que su naturaleza LRD no está establecida; masa del agujero negro del récord anterior (38 M soles, rango 4,5–316 M) atribuida. WebFetch sigue sin resolver dominios. Sin wiki:.
- 2026-12-03 · Cráneos bajo el anfiteatro de Cartagena · «animal raro cámara viral» salió vacío (todo viejo); «arqueólogos hallazgo misterioso esta semana <mes>» (extended) dio 3 hallazgos de hoy y luego «<tema> cráneos Escipión» en español e inglés confirmó con 6+ medios (Infobae, Libertad Digital, eldiario.es, Ara, TechTimes). Cifra 390 vs 400 (titular EFE redondea), «tres niveles» y 277 recuperados son de un solo medio → omitido o atribuido; vínculo con Escipión = hipótesis, se repite «no está probado». Mars «medusa» descartada (grupo espacio, repetía el anterior). WebFetch sigue sin resolver dominios.
- 2026-12-03 · Araña de barro Cryptothele dorotabo · «animal raro cámara viral» (español e inglés) devolvió solo casos viejos; «hallan animal insólito nueva especie <fecha>» (extended) dio escorpión chileno y araña tailandesa, y «<especie> new species» confirmó con 7+ fuentes (Phys.org, EurekAlert, Discover Wildlife, ZooKeys). Fecha de publicación (26 vs 30 nov), tamaño (7,9/5,1 mm, un solo medio) y recuento del género (siete especies, no aclara si incluye la nueva) → atribuidos o señalados; camuflaje = hipótesis, no hay experimentos citados; juveniles de otro parque no confirmados. Grupo: naturaleza (tras espacio y arqueología). WebFetch no resuelve phys.org (dominio no permitido). Sin wiki:.
- 2026-12-04 · Medusa del cielo de Anchorage · «vídeo viral misterio» y «strange sighting caught on camera this week» (extended) dieron 4 candidatos (taxi fantasma de Japón y Mars «medusa»: viejos, descartados; velomóvil de Cádiz: curiosidad sin misterio); «<tema> Snopes kite» y «AARO Iraq jellyfish» confirmaron con 6+ medios, pero las réplicas de KTUU en decenas de cadenas cuentan como UNA sola fuente. Lugar (aparcamiento de centro comercial vs Sexta Avenida), duración (3 min, 22:13, de IBTimes) y vínculo con la base JBER difieren → atribuido o dicho; cometa pulpo = hipótesis de una aficionada; no hay conclusión oficial de AARO sobre Alaska (se dice «hasta donde hemos podido comprobar»). WebFetch no resuelve snopes.com. Grupo: virales (tras naturaleza). Sin wiki:.
- 2026-12-04 · Asteroide KY26 y sonda Phobos 1 · «científicos no se explican hallazgo» y «strange animal… this week» dieron solo noticias viejas (pulpo, pez barreleye de 17 nov, caracol en ámbar); «extraño objeto espacio» (extended) dio KY26 y «<tema> Phobos 1 Loeb Isaacman» confirmó con 8+ medios (Fox News, Scientific American, EarthSky, ESO, Nature Comms). Tema de mediados de noviembre, aún con eco; la cancelación de Hayabusa2 (16 nov) sale de pocos medios y no hay comunicado oficial visto → dicho en el guion; teoría de Loeb sin revisión por pares; fecha de Phobos 1 (1988) de conocimiento general. WebFetch sigue sin resolver dominios. Grupo: espacio (tras virales). Sin wiki:.

- 2026-12-04 · Luz sobre el Popocatépetl · «noticias insólitas misterio vídeo viral <fecha>» (extended) dio 4 candidatos (niño fantasma de Ecatepec y figura en supermercado: sin verificar, descartados; barcos/puentes: nada de hoy); el Popo se confirmó con Uno TV, En Blanco y Negro, Telemundo, pero todas replican UN solo vídeo (@webcamsdemexico) → se cuenta como fuente única y se dice. Campion/UNAM: casos de 2023-24 atribuidos; cohete chino solo para Chile/Argentina, el medio dice que no era similar → dicho. No hay comunicado del Cenapred visto → «hasta donde hemos podido comprobar». WebFetch no resuelve unotv.com. Grupo: virales (tras espacio). Sin wiki:.

- 2026-12-05 · Pterosaurio del cajón (Cambridge) · «hallazgo insólito animal cámara» y «strange discovery camera» (extended) dieron solo viejos o la medusa de Alaska (ya hecha); «científicos descubren especie nueva animal extraño <fecha>» dio 4 hallazgos del día y «<especie> pterosaur» confirmó con 6+ medios (Sci.News, Tetrapod Zoology, BBC Brasil vía A Gazeta/Terra, O Povo). Estudio publicado ~1 nov (la noticia circula en dic) → se dice «acaba de»; dieta (herbívoro/omnívoro) difiere → señalada como duda; hipótesis europea atribuida a los autores; tamaño y cifras no confirmadas omitidas. WebFetch no resuelve sci.news. Grupo: espacio y ciencia (tras virales). Sin wiki:.
- 2026-12-05 · Tumbas mayas de Petén · «animal raro cámara viral» (español/inglés) y «barco/puente imposible» salieron vacíos (solo búfalo en Salta y zorro, sin misterio); «hallazgo arqueológico misterioso esta semana <mes>» (extended) dio 3 candidatos: la cabeza de oro de Pazyryk (descartada: pocos datos, sin medidas ni fecha oficial) y las tumbas mayas, confirmadas con 8+ medios (MCD Guatemala, DCA, Infobae, National Geographic, Tico Times, Arkeonews, Pollar). Cifra de personas (al menos 90 oficial vs más de 100 NatGeo/Infobae) y profundidad del pozo (9 vs 10 m) difieren → dichas como rango; saqueo del palacio y «entrada» de 378 son de un solo medio → atribuidos; violencia sin detalles ni bebés, tono sobrio. Teotihuacán ≈ 1.000 km (distancia calculada). WebFetch no resuelve heritagedaily ni ancient-origins. Grupo: virales/arqueología (tras espacio y ciencia). Sin wiki:.
- 2026-12-05 · Barco clavado bajo puente (Zuidhorn) · «barco/puente imposible vídeo viral» (extended) dio la barcaza de RT; «Zuidhorn brug schip mist» y «<barco> Rijkswaterstaat» en neerlandés confirmó con 7+ medios (RTV Noord, Schuttevaer, Infoleek, RTV Zulthe, VK). Hora (10:50/11:00), nombre del puente y la caseta perdida en 2018 (un medio) difieren → atribuido; no se vio el vídeo: solo se dice lo que cuentan los medios; causa: patrón dice mala estimación, niebla sin aclarar; alcoholemia = trámite, «investigar no es acusar». WebFetch no resuelve transport-online.nl. Grupo: barcos/máquinas (tras virales). Sin wiki:.
- 2026-12-06 · Rape abisal grabado comiendo · «científicos descubren animal extraño <fecha>» y «strange animal caught on camera this week» (extended) dieron escorpión de Atacama (Infobae 4 dic) y el rape; «<tema> Eva Paulus Marine Biodiversity» confirmó con 8+ medios (Phys.org, Gizmodo, Vice, Interesting Engineering, Time News). Fecha de publicación (25 nov) de un medio → «a finales de noviembre»; «primera» vs «quizá la primera» → dicho; pinzas de un solo medio → atribuido; la presa se le puso en la boca, no cazó solo → dicho. Tenerife 2025 = misma especie (CNN Chile). WebFetch no resuelve dominios. Grupo: naturaleza (tras barcos/máquinas). Sin wiki:.

## Diario de la fábrica
<!-- lo escribe GitHub Actions solo -->
- 2026-11-22 00:43 UTC · 2026-11-21-pterodactilo-mexico · ✅ subido a YouTube · run 44964848127
- 2026-11-22 00:43 UTC · 2026-11-22-corzo-unicornio-estonia · ✅ subido a YouTube · run 44964848127
- 2026-11-22 08:43 UTC · 2026-11-22-insecto-glaciar-patagonia · ✅ subido a YouTube · run 45001119725
- 2026-11-22 16:46 UTC · 2026-11-22-tres-estrellas-imposibles · ✅ subido a YouTube · run 45041811222
- 2026-11-23 00:36 UTC · 2026-11-23-ciberataque-178-webs-optimizely · ✅ subido a YouTube · run 45086683789
- 2026-11-23 08:35 UTC · 2026-11-23-marquez-decimo-titulo · ✅ subido a YouTube · run 45135743577
- 2026-11-24 00:42 UTC · 2026-11-24-anthropic-salida-bolsa-record · ✅ subido a YouTube · run 45294307428
- 2026-11-24 16:43 UTC · 2026-11-24-gta6-record-ventas · ✅ subido a YouTube · run 45433083288
- 2026-11-25 00:44 UTC · 2026-11-25-ueno-bank-paraguay · ✅ subido a YouTube · run 45515199342
- 2026-11-25 08:40 UTC · 2026-11-25-google-chips-contra-nvidia · ✅ subido a YouTube · run 45573305371
- 2026-11-26 00:47 UTC · 2026-11-26-final-libertadores-estudiantes-palmeiras · ✅ subido a YouTube · run 45726190334
- 2026-11-26 08:35 UTC · 2026-11-26-bitcoin-cae-60000 · ✅ subido a YouTube · run 45780173887
- 2026-11-26 16:41 UTC · 2026-11-26-fifa-hackeo-12gb · ✅ subido a YouTube · run 45855467166
- 2026-11-27 00:39 UTC · 2026-11-27-chapo-isidro-captura · ✅ subido a YouTube · run 45914568116
- 2026-11-27 08:53 UTC · 2026-11-27-jensen-huang-nvidia-vuelve · ✅ subido a YouTube · run 45963045913
- 2026-11-27 16:43 UTC · 2026-11-27-spacex-millon-satelites-fcc · ✅ subido a YouTube · run 46030507313
- 2026-11-28 00:44 UTC · 2026-11-28-black-friday-tiendas-falsas · ✅ subido a YouTube · run 46086036753
- 2026-11-28 08:48 UTC · 2026-11-29-oro-argentino-londres · ✅ subido a YouTube · run 46124155706
- 2026-11-28 16:46 UTC · 2026-11-28-nvidia-blackwell-shanghai · ✅ subido a YouTube · run 46163300097
- 2026-11-29 00:49 UTC · 2026-11-29-med-emre-barco-volcado · ✅ subido a YouTube · run 46204678408
- 2026-11-29 08:45 UTC · 2026-11-29-el-cuerpo-netflix-peticion · ✅ subido a YouTube · run 46240921098
- 2026-11-29 16:44 UTC · 2026-11-29-palmeiras-campeon-libertadores · ✅ subido a YouTube · run 46282013605
- 2026-11-30 00:43 UTC · 2026-11-30-hilux-pregunta-meta-ai · ✅ subido a YouTube · run 46326771317
- 2026-11-30 08:43 UTC · 2026-11-30-rumor-ia-rompe-cifrado · ✅ subido a YouTube · run 46378684406
- 2026-11-30 16:44 UTC · 2026-11-30-primer-extranjero-estacion-china · ✅ subido a YouTube · run 46458063048
- 2026-12-01 00:34 UTC · 2026-12-01-cyber-monday-record-15000-millones · ✅ subido a YouTube · run 46542425375
- 2026-12-01 16:40 UTC · 2026-12-01-reclusa-embarazada-fuga-whataburger · ✅ subido a YouTube · run 46686920017
- 2026-12-02 00:47 UTC · 2026-12-02-muere-warren-buffett · ✅ subido a YouTube · run 46775693491
- 2026-12-02 08:51 UTC · 2026-12-02-jensen-huang-congreso-espia · ✅ subido a YouTube · run 46838137872
- 2026-12-02 16:38 UTC · 2026-12-02-spark-azul-esposado-yopal · ✅ subido a YouTube · run 46922371206
- 2026-12-03 00:40 UTC · 2026-12-03-webb-mancha-roja-universo-bebe · ✅ subido a YouTube · run 47000434667
- 2026-12-03 08:44 UTC · 2026-12-03-cartagena-390-craneos-anfiteatro · ✅ subido a YouTube · run 47063502560
- 2026-12-03 16:51 UTC · 2026-12-03-arana-barro-fantasma-tailandia · ✅ subido a YouTube · run 47146606791
- 2026-12-04 00:48 UTC · 2026-12-04-medusa-arcoiris-alaska · ✅ subido a YouTube · run 47233211948
- 2026-12-04 08:49 UTC · 2026-12-04-asteroide-ky26-sonda-sovietica · ✅ subido a YouTube · run 47294435710
- 2026-12-04 16:44 UTC · 2026-12-04-luz-desaparece-popocatepetl · ✅ subido a YouTube · run 47372004656
- 2026-12-05 00:51 UTC · 2026-12-05-pterosaurio-cajon-cambridge · ✅ subido a YouTube · run 47451666066
- 2026-12-05 08:41 UTC · 2026-12-05-tumba-maya-comal-teotihuacan · ✅ subido a YouTube · run 47497323267
- 2026-12-05 16:38 UTC · 2026-12-05-barco-clavado-puente-niebla · ✅ subido a YouTube · run 47539874730
- 2026-12-06 00:51 UTC · 2026-12-06-pez-abisal-grabado-comiendo · ✅ subido a YouTube · run 47585782654
