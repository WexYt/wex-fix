(function(){
/* Diagnóstico: datos R + FLOWS extraídos de diagnostico-paso-a-paso.html */
var R = {
        /* ----- Celular: no enciende ----- */
        cel_bateria_descargada: { t: "Batería en descarga profunda o accesorio de carga malo", c: "El equipo estaba bien: la batería llegó a 0% real y necesitó carga sostenida para revivir, o el cargador del cliente ya no entrega corriente.", a: "Déjalo cargando hasta 100% con un cargador confiable, revisa la salud de la batería en ajustes y prueba un ciclo completo. Si se vuelve a descargar demasiado rápido, sigue el flujo «Se calienta o la batería dura poco».", n: "Básico", time: "20–30 min" },
        cel_sistema_congelado: { t: "Sistema congelado (no era falla de hardware)", c: "El sistema quedó colgado en un estado del que no salía solo; el reinicio forzado lo recuperó sin abrir el equipo.", a: "Actualiza el sistema y las apps, revisa que no se repita en 24–48 h de uso normal y entrega. Si se congela seguido, sospecha de una app o de memoria interna empezando a fallar.", n: "Básico", time: "15 min" },
        cel_cache: { t: "Caché del sistema corrupta tras una actualización", c: "El arranque fallaba por datos temporales dañados, algo típico después de actualizar el sistema operativo.", a: "Haz un arranque completo, verifica que todas las apps abran bien y entrega. No hace falta formatear ni cambiar piezas.", n: "Básico", time: "20 min" },
        cel_software: { t: "Sistema dañado: flasheo; si persiste, memoria interna", c: "El firmware está corrupto. Si un flasheo limpio con el firmware oficial falla o el bootloop vuelve, la memoria interna (eMMC/UFS) está dañada y ya es trabajo de placa.", a: "Primero intenta rescatar los datos del cliente. Flashea el firmware oficial del modelo exacto. Si el proceso marca errores de escritura, diagnostica memoria: reparación de placa o cambio de placa, y cotiza como tal.", n: "Intermedio → Avanzado", time: "1–2 h" },
        cel_puerto: { t: "Puerto de carga dañado o con falso contacto", c: "La inspección muestra la causa: suciedad compactada, pines doblados o daño por líquido en el puerto. Sin energía entrando, el equipo no puede arrancar.", a: "Limpia primero y vuelve a probar. Si hay pines dañados, cambia el módulo/flex de carga o el puerto con microsoldadura según el modelo. Confirma midiendo consumo al cargar.", n: "Intermedio", time: "40–60 min" },
        cel_placa_carga: { t: "No llega energía a la placa: circuito de carga abierto", c: "Consumo cero con puerto sano apunta a flex de carga cortado, conector FPC dañado o línea VBUS interrumpida antes del IC de carga.", a: "Abre el equipo: asienta y prueba un flex de carga conocido bueno, revisa el conector FPC y mide continuidad de VBUS con el multímetro siguiendo el esquemático del modelo.", n: "Avanzado (placa)", time: "1–2 h" },
        cel_placa_consumo: { t: "Consume corriente pero no arranca: placa o pantalla", c: "Hay consumo, así que la energía sí entra. Puede ser un corto o el PMIC en la placa… o simplemente una pantalla muerta que hace parecer muerto al equipo.", a: "Antes de condenar la placa, prueba una pantalla conocida buena. Si tampoco arranca, trabaja la placa con fuente de laboratorio: busca la zona que calienta y mide las líneas principales.", n: "Avanzado (placa)", time: "1–3 h" },
        /* ----- Celular: no carga ----- */
        cel_accesorio: { t: "Era el cable o el cargador del cliente", c: "El equipo carga bien con accesorios confiables: el problema nunca estuvo en el teléfono.", a: "Recomienda un cargador y cable certificados de la potencia que el modelo soporta. Entrega sin abrir el equipo.", n: "Básico", time: "10 min" },
        cel_suciedad: { t: "Puerto obstruido con pelusa y suciedad", c: "La suciedad compactada al fondo del puerto impide que el conector entre completo y haga contacto.", a: "Limpia con herramienta plástica o de madera y aire comprimido, nunca con metal que pueda doblar pines. Confirma que el cable ahora entra hasta el fondo con un clic firme.", n: "Básico", time: "10–15 min" },
        cel_puerto_desgaste: { t: "Pines del puerto desgastados o doblados", c: "Un cable que solo carga en cierto ángulo es la firma clásica de pines dañados dentro del puerto.", a: "Cambia el módulo de carga completo si el modelo lo trae separado; si el puerto va soldado a la placa, es trabajo de microsoldadura. Prueba carga y datos al terminar.", n: "Intermedio", time: "40–60 min" },
        cel_linea_puerto: { t: "Falla en la línea del puerto, no en la batería", c: "Carga por vía inalámbrica pero no por cable: la batería y el IC de carga trabajan bien; el problema está entre el puerto y la placa.", a: "Revisa y asienta el flex de carga, prueba con un flex nuevo y mide continuidad de la línea VBUS desde el puerto hasta la placa.", n: "Intermedio", time: "45–90 min" },
        cel_bateria_ic: { t: "Batería degradada o IC de carga limitando", c: "Corriente de carga anormalmente baja y estable suele ser batería al final de su vida útil; si con batería nueva no mejora, es el IC de carga.", a: "Prueba primero con una batería conocida buena: es lo barato. Si el consumo sigue bajo, el diagnóstico pasa a placa (IC de carga).", n: "Intermedio", time: "30–60 min" },
        cel_fpc: { t: "Conector FPC del flex de carga con falso contacto", c: "Un consumo que aparece y desaparece al mover el equipo indica el conector interno flojo, sucio o con pines levantados.", a: "Abre, desconecta y vuelve a asentar el flex presionando parejo; limpia los contactos. Si el conector está dañado, cambia flex o conector según el caso.", n: "Intermedio", time: "30–45 min" },
        /* ----- Celular: pantalla sin imagen ----- */
        cel_backlight: { t: "Imagen presente pero sin luz: retroiluminación", c: "Se ve la imagen con linterna, así que el panel sí trabaja; lo que falta es la luz de fondo (en pantallas LCD) o su circuito en la placa.", a: "Revisa el flex y el conector de la pantalla. Prueba con otra pantalla: si da luz, era el panel; si no, es el circuito de backlight en placa.", n: "Intermedio", time: "40–60 min" },
        cel_panel: { t: "Panel dañado por golpe", c: "Grietas, manchas o fugas internas del panel explican la pantalla negra aunque el equipo siga vivo por dentro.", a: "Confirma conectando una pantalla de repuesto antes de pedir la pieza definitiva. Al cambiarla, prueba táctil, brillo y sensores en todo el panel.", n: "Intermedio", time: "45–90 min" },
        cel_flex_display: { t: "Falso contacto o software de pantalla", c: "Muestra el logo al arrancar y luego pierde la imagen: el panel responde, así que sospecha del flex mal asentado o de un fallo de sistema al cargar el controlador de pantalla.", a: "Asienta el conector del flex de pantalla, prueba arranque en modo seguro y actualiza el sistema. Si se repite sin tocarlo, prueba otra pantalla.", n: "Básico → Intermedio", time: "30 min" },
        cel_display_placa: { t: "Sin imagen ni con pantalla buena: línea de display en placa", c: "Descartados panel y flex, la falla está en la alimentación o las líneas de datos de la pantalla en la placa madre.", a: "Mide con multímetro las tensiones del conector de pantalla contra el esquemático del modelo y revisa componentes cercanos al conector. Trabajo de placa con microscopio.", n: "Avanzado (placa)", time: "1–3 h" },
        /* ----- Celular: batería / calor ----- */
        cel_app: { t: "Una app está drenando la batería", c: "El consumo anormal está localizado en una aplicación, típico después de instalarla o actualizarla.", a: "Actualiza o desinstala la app y confirma en modo seguro (ahí solo corren apps del sistema). Entrega con la gráfica de consumo ya normal.", n: "Básico", time: "20 min" },
        cel_hinchada: { t: "⚠ Batería hinchada: reemplazo urgente", c: "Una batería inflada es un riesgo real de incendio y puede reventar la pantalla desde adentro. No es un problema «de rendimiento», es de seguridad.", a: "No lo pongas a cargar ni lo presiones. Retira la batería con guantes y sin perforarla, deséchala como residuo peligroso y coloca una nueva. Revisa que la tapa y la pantalla no hayan quedado deformadas.", n: "Intermedio", time: "30–45 min" },
        cel_corto_parcial: { t: "Consumo en reposo: corto parcial en placa", c: "Calor localizado sin usar el equipo significa un componente consumiendo de forma permanente: cámara, IC de audio, de carga o una línea con fuga.", a: "Con fuente de laboratorio mide el consumo en reposo y localiza el punto caliente (cámara térmica, alcohol isopropílico o técnica de rosin). Repara el componente en placa.", n: "Avanzado (placa)", time: "1–3 h" },
        cel_bateria_vieja: { t: "Batería al final de su vida útil", c: "Salud por debajo del 80%, calor general solo durante el uso y sin consumos anómalos: la batería ya no retiene carga como antes.", a: "Confirma la salud en el diagnóstico del sistema y cambia la batería. Aprovecha para revisar que el puerto y la carga rápida funcionen con la nueva.", n: "Básico", time: "25–40 min" },
        /* ----- PC: no enciende ----- */
        pc_alimentacion: { t: "Era la alimentación externa", c: "Tomacorriente, cable de poder o interruptor de la fuente: el equipo nunca recibió energía.", a: "Entrega probando frente al cliente con su propio cable si quedó bueno, y recomienda un regulador o no-break si la zona tiene variaciones de voltaje.", n: "Básico", time: "10 min" },
        pc_fuente: { t: "Fuente de poder dañada", c: "La fuente no entrega voltajes ni siquiera probada por separado: murió ella, no la placa.", a: "Cámbiala por una de potencia y calidad iguales o mejores. Antes de entregar, verifica que el fallo de la fuente no haya dañado la placa ni los discos: arranca y prueba todo.", n: "Básico → Intermedio", time: "30–45 min" },
        pc_boton_placa: { t: "Botón de encendido o placa madre", c: "La fuente entrega voltajes pero el equipo no reacciona ni puenteando el encendido: el problema está en el panel frontal o en la placa.", a: "Puentea los pines PWR_SW del panel frontal con un destornillador: si arranca, es el botón o su cable. Si no arranca, revisa la placa (capacitores abultados, daño visible) y prueba con otra placa.", n: "Intermedio", time: "45–90 min" },
        pc_descarte: { t: "Método de descarte: un periférico o tarjeta está frenando el arranque", c: "Con el mínimo conectado el equipo arranca: alguna pieza agregada (GPU, disco, USB, tarjeta) está en corto o mal asentada.", a: "Conecta las piezas de una en una, probando el arranque tras cada una. La última conectada antes de que vuelva la falla es la culpable: límpiala, reaséntala o cámbiala.", n: "Intermedio", time: "45–90 min" },
        pc_ram: { t: "Memoria RAM o su slot", c: "Arrancó con un solo módulo o en otro slot: había un módulo dañado o un slot con falso contacto.", a: "Limpia los contactos con goma de borrar e isopropílico, prueba cada módulo por separado en cada slot y deja trabajando solo lo que pase la prueba. Cotiza el módulo si uno está muerto.", n: "Básico → Intermedio", time: "30 min" },
        pc_placa_cpu: { t: "Placa madre o procesador", c: "Descartados fuente, RAM y periféricos, quedan la placa y el CPU: pines del socket doblados, capacitores dañados o la placa muerta.", a: "Inspecciona el socket con lupa buscando pines doblados y la placa buscando daño físico. Si tienes equipo de prueba, cruza placa y procesador para aislar cuál de los dos es.", n: "Avanzado", time: "1–2 h" },
        /* ----- PC: sin imagen ----- */
        pc_monitor: { t: "Era el monitor o el cable de video", c: "El equipo sí da imagen: fallaba la pantalla, el cable o estaba conectado a la salida equivocada.", a: "Cambia el cable (HDMI/DP se dañan más de lo que parece) y confirma en qué salida queda conectado. Entrega mostrando imagen frente al cliente.", n: "Básico", time: "10–15 min" },
        pc_codigo: { t: "El código de error ya dijo la falla", c: "Los pitidos o el LED de diagnóstico (CPU / DRAM / VGA / BOOT) apuntan directo al subsistema que no pasa la autoprueba de arranque.", a: "DRAM: reasienta y prueba la RAM módulo por módulo. VGA: reasienta la tarjeta de video y su alimentación. CPU: revisa disipador y alimentación de 8 pines. BOOT: revisa el disco de arranque. Actúa solo sobre el subsistema marcado.", n: "Intermedio", time: "30–60 min" },
        pc_gpu: { t: "Tarjeta de video dedicada dañada o mal asentada", c: "Hay imagen por la salida integrada pero no por la dedicada: la GPU no está trabajando.", a: "Reasienta la tarjeta, revisa su conector de alimentación y pruébala en otro equipo si puedes. Si tampoco da imagen ahí, la tarjeta está dañada: cotiza reemplazo según el uso del cliente.", n: "Intermedio", time: "30–60 min" },
        pc_cmos: { t: "Configuración de BIOS corrupta o falso contacto", c: "El clear CMOS o reasentar la RAM devolvió la imagen: valores dañados en la configuración de arranque.", a: "Vuelve a configurar fecha, orden de arranque y perfil de memoria. Si el equipo pierde la hora al desconectarlo, cambia también la pila CR2032 de la placa.", n: "Básico → Intermedio", time: "20–30 min" },
        pc_sin_imagen_placa: { t: "Descartado lo común: fuente bajo carga o placa madre", c: "Sin imagen tras probar monitor, RAM y CMOS, quedan la fuente que «enciende pero no sostiene» y la placa madre.", a: "Prueba con una fuente conocida buena conectada completa (no solo el puente) y una RAM de repuesto. Si sigue sin imagen, el diagnóstico es placa madre.", n: "Intermedio → Avanzado", time: "1 h" },
        /* ----- PC: lenta ----- */
        pc_hdd: { t: "Disco mecánico muriendo: clonar a SSD", c: "Un HDD con sectores dañados o salud en riesgo pone todo el sistema a esperar: es la causa número uno de «computadora lentísima».", a: "Respalda los datos del cliente primero. Clona el disco a un SSD (o instala limpio si la clonación falla por sectores) y verifica el arranque. La diferencia de velocidad es inmediata.", n: "Intermedio", time: "1–3 h (según datos)" },
        pc_inicio: { t: "Arranque saturado de programas y posible malware", c: "El disco está sano: lo que sobra es software cargando al inicio, antivirus duplicados o programas no deseados consumiendo el disco.", a: "Desactiva del inicio todo lo que no sea esencial, deja un solo antivirus, corre un análisis antimalware completo y desinstala lo que el cliente no reconozca.", n: "Básico", time: "40–60 min" },
        pc_malware_cpu: { t: "Un proceso sospechoso está comiéndose el CPU", c: "Consumo alto y constante de un proceso que el cliente no reconoce: malware, mineros o servicios basura instalados con otros programas.", a: "Corre análisis antimalware completo (idealmente también un escaneo offline), revisa tareas programadas y programas de inicio, y elimina el origen, no solo el proceso.", n: "Intermedio", time: "1–2 h" },
        pc_temps: { t: "Sobrecalentamiento: el procesador se frena solo", c: "Al pasar de ~90 °C la CPU baja su velocidad para protegerse (thermal throttling) y todo se siente lento aunque el hardware esté sano.", a: "Limpia disipador y ventiladores, cambia la pasta térmica y verifica el flujo de aire de la caja. Confirma temperaturas bajo carga al terminar: deben bajar de forma clara.", n: "Básico → Intermedio", time: "40–60 min" },
        pc_poca_ram: { t: "RAM insuficiente para el uso actual", c: "Con la memoria casi llena en reposo, el sistema vive usando el disco como memoria (swap) y todo tarda.", a: "Amplía la RAM (revisa tipo, frecuencia y máximo que soporta la placa) y de paso reduce los programas de inicio. Si el disco aún es mecánico, el SSD sigue siendo la mejora mayor.", n: "Básico", time: "30 min" },
        pc_mixto: { t: "Cuello de botella combinado: disco y sistema cargado", c: "Ni temperaturas ni un proceso culpable: es la suma de disco lento, sistema con años de programas y mantenimiento pendiente.", a: "Orden recomendado: respaldo → SSD si aún trae HDD → instalación limpia del sistema → solo el software que el cliente usa. Es el «servicio completo» que deja el equipo como nuevo.", n: "Intermedio", time: "2–3 h" },
        /* ----- PC: pantallas azules / reinicios ----- */
        pc_driver: { t: "Driver de video corrupto", c: "La falla aparecía al exigir gráficos y se resolvió con la instalación limpia del controlador: era software, no la tarjeta.", a: "Deja el driver estable instalado (no siempre el más nuevo es el mejor), prueba con el mismo juego o programa que disparaba la falla y entrega.", n: "Básico", time: "30–45 min" },
        pc_gpu_fuente: { t: "GPU o fuente fallando bajo carga", c: "Con driver limpio la falla sigue solo cuando se exige: o la tarjeta se cae al calentarse o la fuente no sostiene el consumo máximo.", a: "Prueba primero con una fuente conocida buena de potencia suficiente: es lo barato de probar. Si sigue fallando, la GPU está dañada y toca cotizarla.", n: "Intermedio", time: "1 h" },
        pc_driver_sys: { t: "Un driver concreto provoca la pantalla azul", c: "El código de error nombra un archivo .sys: ese controlador (red, audio, antivirus, periférico) es el responsable directo.", a: "Actualiza ese driver desde la página oficial del fabricante o desinstala el dispositivo asociado y deja que el sistema lo reinstale. Observa 24–48 h sin la falla antes de cerrar el caso.", n: "Básico → Intermedio", time: "30–60 min" },
        pc_ram_danada: { t: "Módulo de RAM dañado confirmado por MemTest", c: "Los errores en la prueba de memoria explican pantallas azules «aleatorias»: datos que se corrompen al pasar por la RAM.", a: "Identifica qué módulo marca errores probándolos por separado y cámbialo por uno de iguales características. Repite la prueba con el nuevo hasta completar pasadas sin errores.", n: "Intermedio", time: "1–2 h (la prueba manda)" },
        pc_bsod_varios: { t: "RAM sana: revisa disco, archivos del sistema y fuente", c: "Sin errores de memoria, las pantallas azules suelen venir de un disco con sectores malos, archivos del sistema corruptos o una fuente inestable.", a: "En orden: salud SMART del disco → sfc /scannow y DISM para reparar el sistema → prueba con fuente conocida buena. Si todo pasa, sospecha de la placa madre.", n: "Intermedio", time: "1–2 h" }
      };

      var FLOWS = {
        phone: [
          { id: "cel_no_enciende", name: "No enciende", sub: "Sin respuesta al botón de encendido", start: "a",
            nodes: {
              a: { q: "Conéctalo a cargar con un cargador y cable que sepas que funcionan. Déjalo así 15 minutos. ¿Reacciona de alguna forma?", do: "Busca cualquier señal de vida: ícono de batería en pantalla, LED de carga, una vibración o el logo del fabricante.", tip: "Un equipo con la batería en 0% real puede tardar varios minutos en mostrar el primer ícono. No lo declares muerto antes de esos 15 minutos.", opts: [
                { label: "Sí, algo reacciona", next: "b" },
                { label: "No, nada de nada", next: "c" } ] },
              b: { q: "¿Termina de encender y llega a la pantalla principal?", do: "Déjalo completar el arranque sin tocarlo. Observa si pasa del logo o si se reinicia en el intento.", tip: "Si se queda en el logo más de 10 minutos, ya no es «arranque lento»: es un bootloop.", opts: [
                { label: "Sí, enciende completo", res: "cel_bateria_descargada" },
                { label: "Se queda en el logo o se reinicia", next: "d" } ] },
              c: { q: "Haz un reinicio forzado: mantén presionados encendido + bajar volumen durante 10 a 15 segundos. ¿Reacciona ahora?", do: "La combinación varía por marca (en iPhone es una secuencia de volumen y botón lateral). Busca la del modelo exacto si la primera no funciona.", tip: "Este paso no borra datos. Solo fuerza el reinicio del hardware cuando el sistema está congelado.", opts: [
                { label: "Sí, revivió", res: "cel_sistema_congelado" },
                { label: "Sigue sin reaccionar", next: "e" } ] },
              d: { q: "Entra al modo recovery y borra solo la partición de caché (wipe cache partition, sin borrar datos). ¿Arranca después?", do: "El recovery se abre con una combinación de botones al encender; varía por marca. Asegúrate de elegir la opción de caché, no la de restablecer de fábrica.", tip: "Antes de cualquier paso que toque el sistema, pregunta al cliente por su respaldo: un restablecimiento borra todo.", opts: [
                { label: "Sí, arrancó normal", res: "cel_cache" },
                { label: "Sigue en bootloop", res: "cel_software" } ] },
              e: { q: "Inspecciona el puerto de carga con lupa y buena luz. ¿Ves suciedad compactada, pines doblados o rastros de líquido?", do: "Mira hasta el fondo del puerto: la pelusa compactada se ve como una capa gris que impide que el conector entre completo.", tip: "Limpia solo con herramientas plásticas o de madera. Un objeto metálico puede doblar los pines que estás tratando de salvar.", opts: [
                { label: "Sí, hay daño o suciedad", res: "cel_puerto" },
                { label: "El puerto se ve bien", next: "f" } ] },
              f: { q: "Con un medidor USB o la fuente de laboratorio, ¿el equipo consume corriente al conectarlo a cargar?", do: "Un equipo sano que carga toma desde ~0.4 A en adelante. Anota el valor exacto: ese número separa «no entra energía» de «entra pero no arranca».", tip: "El medidor USB cuesta poco y es la herramienta que más tiempo ahorra en este tipo de falla. Úsalo siempre antes de abrir.", opts: [
                { label: "Sí consume corriente", res: "cel_placa_consumo" },
                { label: "Consumo cero", res: "cel_placa_carga" } ] }
            } },
          { id: "cel_no_carga", name: "No carga", sub: "Enciende, pero la batería no sube", start: "a",
            nodes: {
              a: { q: "Prueba con otro cable y otro cargador, de la potencia que el modelo soporta. ¿Carga con ellos?", do: "Usa accesorios del taller que sepas que funcionan, no otros del cliente. Prueba también en otro tomacorriente.", tip: "Los cables son la causa más común de «no carga» y lo último que el cliente sospecha. Descártalos siempre primero.", opts: [
                { label: "Sí, ya carga", res: "cel_accesorio" },
                { label: "No, sigue sin cargar", next: "b" } ] },
              b: { q: "Mira el puerto con lupa: ¿hay pelusa o suciedad compactada al fondo?", do: "Compara la profundidad con un puerto sano: si el conector no entra completo y no hace clic, casi seguro hay suciedad.", tip: "La pelusa de bolsillo se compacta un poco con cada conexión hasta que el cable ya no alcanza los pines.", opts: [
                { label: "Sí, está obstruido", res: "cel_suciedad" },
                { label: "Está limpio", next: "c" } ] },
              c: { q: "Al conectar el cable, ¿queda flojo, se sale fácil o solo carga si lo sostienes en cierto ángulo?", do: "Mueve el conector suavemente de lado a lado y observa si el ícono de carga aparece y desaparece.", tip: "«Solo carga si lo acomodo» es la descripción clásica de pines desgastados dentro del puerto.", opts: [
                { label: "Sí, hay que acomodarlo", res: "cel_puerto_desgaste" },
                { label: "No, entra firme", next: "d" } ] },
              d: { q: "Si el modelo tiene carga inalámbrica, ¿carga por esa vía? Y por cable, ¿qué pasa exactamente?", do: "La carga inalámbrica salta el puerto y el flex: si funciona, batería e IC de carga quedan casi descartados de un golpe.", tip: "Sin carga inalámbrica disponible, pasa directo a medir el consumo con el medidor USB.", opts: [
                { label: "Inalámbrica sí, cable no", res: "cel_linea_puerto" },
                { label: "Ninguna, o carga lentísimo", next: "e" } ] },
              e: { q: "Con el medidor USB conectado, ¿cómo se comporta el consumo?", do: "Anota el valor y si es estable: un equipo con carga rápida sana toma entre 1 y 3 A según el modelo; menos de 0.5 A sostenido es anormal.", tip: "Si el consumo sube y baja al mover apenas el equipo, piensa en falso contacto interno antes que en la batería.", opts: [
                { label: "Bajo pero estable (menos de 0.5 A)", res: "cel_bateria_ic" },
                { label: "Inestable, va y viene", res: "cel_fpc" } ] }
            } },
          { id: "cel_pantalla", name: "Pantalla sin imagen", sub: "Suena y vibra, pero no se ve nada", start: "a",
            nodes: {
              a: { q: "¿El equipo da señales de estar encendido aunque no se vea nada?", do: "Llámalo desde otro teléfono, escucha sonidos de notificación, siente si vibra o si el asistente de voz responde.", tip: "Si no hay ninguna señal de vida, no es un problema de pantalla: ve al flujo «No enciende».", opts: [
                { label: "Sí, vive pero no se ve", next: "b" },
                { label: "No, está totalmente muerto", jump: "cel_no_enciende" } ] },
              b: { q: "En un cuarto oscuro, ilumina la pantalla con una linterna en ángulo rasante. ¿Se distingue una imagen muy tenue?", do: "Busca el logo o la pantalla de bloqueo apenas visibles, como una sombra bajo el cristal.", tip: "Este truco separa dos fallas distintas: «no hay imagen» de «hay imagen pero no hay luz». Cada una tiene otra reparación.", opts: [
                { label: "Sí, se ve una imagen tenue", res: "cel_backlight" },
                { label: "No, negra por completo", next: "c" } ] },
              c: { q: "¿La pantalla tiene golpe, grieta, o manchas negras o moradas que se expanden?", do: "Revisa también los bordes: un golpe en la esquina puede matar el panel sin romper el cristal de forma evidente.", tip: "Las manchas moradas que crecen día a día son fuga interna del panel: ese daño no se detiene solo.", opts: [
                { label: "Sí, hay daño visible", res: "cel_panel" },
                { label: "Se ve intacta", next: "d" } ] },
              d: { q: "Haz un reinicio forzado y observa el arranque: ¿aparece el logo aunque luego la imagen se pierda?", do: "Si el logo se ve, el panel sí puede mostrar imagen: la falla ocurre cuando el sistema termina de cargar.", tip: "Anota el momento exacto en que se pierde la imagen: antes, durante o después del logo. Ese dato orienta entre flex y sistema.", opts: [
                { label: "El logo sí aparece", res: "cel_flex_display" },
                { label: "Ni el logo aparece", res: "cel_display_placa" } ] }
            } },
          { id: "cel_bateria", name: "Se calienta o la batería dura poco", sub: "Consumo anormal y calor", start: "a",
            nodes: {
              a: { q: "¿El problema empezó justo después de instalar una app, actualizar el sistema, o de un golpe o líquido?", do: "Pregunta al cliente cuándo lo notó por primera vez y qué cambió en esos días. La coincidencia en el tiempo es una pista fuerte.", tip: "Un consumo que nace con una actualización casi nunca es la batería «que se murió de repente».", opts: [
                { label: "Tras una app o actualización", next: "b" },
                { label: "Sin causa clara, o tras golpe/líquido", next: "c" } ] },
              b: { q: "En Ajustes → Batería, ¿alguna app aparece con un consumo desproporcionado?", do: "Compara el consumo con el tiempo de uso real de esa app: 40% de batería con 10 minutos de uso es una app culpable, no «uso normal».", tip: "El modo seguro desactiva las apps de terceros: si ahí el consumo se normaliza, la culpable es una app, seguro.", opts: [
                { label: "Sí, una app destaca", res: "cel_app" },
                { label: "Ninguna app destaca", next: "c" } ] },
              c: { q: "¿La tapa trasera está abultada o la pantalla se está despegando por un borde?", do: "Pasa el dedo por los bordes y apoya el equipo sobre una mesa plana: si «baila», algo lo está empujando desde adentro.", tip: "⚠ Si la batería está hinchada, no lo pongas a cargar «para probar». Es el único paso de esta guía que se salta por seguridad.", opts: [
                { label: "Sí, está abultado", res: "cel_hinchada" },
                { label: "No, todo está plano", next: "d" } ] },
              d: { q: "Déjalo en reposo, con todo cerrado, unos 15 minutos. ¿Sigue caliente en una zona concreta?", do: "Toca y compara zonas: alrededor de la cámara, el centro, la parte baja. Un punto caliente fijo en reposo es consumo fantasma localizado.", tip: "El calor general solo al jugar o grabar video puede ser normal; el calor en reposo, nunca.", opts: [
                { label: "Sí, una zona se calienta sola", res: "cel_corto_parcial" },
                { label: "Solo se calienta al usarlo", res: "cel_bateria_vieja" } ] }
            } }
        ],
        pc: [
          { id: "pc_no_enciende", name: "No enciende", sub: "Sin respuesta al botón de poder", start: "a",
            nodes: {
              a: { q: "Al presionar el botón de encendido, ¿hay alguna señal de vida?", do: "Busca LED en la fuente o la placa, ventiladores que giren aunque sea un segundo, pitidos o el clic de la fuente.", tip: "«Cero señales» y «arranca y se apaga» son dos fallas distintas: separarlas aquí ahorra la mitad del trabajo.", opts: [
                { label: "Ninguna señal", next: "b" },
                { label: "Hay señales, pero no arranca", next: "d" } ] },
              b: { q: "Verifica la alimentación externa: tomacorriente probado con otro equipo, interruptor trasero de la fuente en ON y otro cable de poder. ¿Algo de eso fallaba?", do: "Prueba también sin regleta ni no-break de por medio: conéctala directo a la pared.", tip: "Parece obvio y por eso se salta: una parte real de los «no enciende» muere en este paso.", opts: [
                { label: "Sí, ahí estaba el problema", res: "pc_alimentacion" },
                { label: "Todo eso está correcto", next: "c" } ] },
              c: { q: "Prueba la fuente por separado (puente en el conector de 24 pines o tester de fuentes). ¿Entrega los voltajes?", do: "Con el puente, el ventilador de la fuente debe girar. El tester confirma 12 V, 5 V y 3.3 V sin adivinar.", tip: "Desconecta la fuente de la placa antes de puentearla: la prueba es de la fuente sola, no del equipo.", opts: [
                { label: "No entrega voltajes", res: "pc_fuente" },
                { label: "Sí entrega voltajes", res: "pc_boton_placa" } ] },
              d: { q: "Arma el «mínimo viable»: solo placa, procesador, una RAM y fuente. Sin tarjeta de video, sin discos, sin USB. ¿Arranca así?", do: "Desconecta todo lo demás físicamente, no solo «deshabilitado». Si el CPU no tiene gráficos integrados, deja la GPU pero quita lo demás.", tip: "Este es el paso más poderoso en PC: convierte diez sospechosos en una lista que se prueba de uno en uno.", opts: [
                { label: "Sí, con el mínimo arranca", res: "pc_descarte" },
                { label: "Ni así arranca", next: "e" } ] },
              e: { q: "Deja un solo módulo de RAM y pruébalo en cada slot, limpiando antes sus contactos. ¿Arranca en alguna combinación?", do: "Limpia los contactos dorados con goma de borrar suave y luego con alcohol isopropílico. Reasienta hasta escuchar ambos clics de los seguros.", tip: "La RAM mal asentada es la causa más común de «enciende pero no arranca» después de mover o limpiar un equipo.", opts: [
                { label: "Sí, arrancó", res: "pc_ram" },
                { label: "Ninguna combinación funciona", res: "pc_placa_cpu" } ] }
            } },
          { id: "pc_sin_imagen", name: "Enciende pero no da imagen", sub: "Ventiladores giran, pantalla negra", start: "a",
            nodes: {
              a: { q: "¿El monitor y el cable de video funcionan probados con otro equipo? ¿Probaste otra salida de video?", do: "Revisa también que el cable esté en la salida correcta: con tarjeta dedicada, el monitor va a la tarjeta, no a la placa.", tip: "El error de conectar el monitor a la placa teniendo GPU dedicada es un clásico que llega al taller cada semana.", opts: [
                { label: "El monitor o cable fallaba", res: "pc_monitor" },
                { label: "Monitor y cable están bien", next: "b" } ] },
              b: { q: "¿El equipo emite pitidos al arrancar o enciende algún LED de diagnóstico en la placa (CPU, DRAM, VGA, BOOT)?", do: "Acércate a escuchar el patrón de pitidos y busca los cuatro LED junto a la RAM en placas modernas. Anota cuál queda encendido.", tip: "Ese LED o patrón es la propia placa diciendo qué no pasó su autoprueba. Es un diagnóstico gratuito: úsalo antes de desarmar.", opts: [
                { label: "Sí, hay código o LED", res: "pc_codigo" },
                { label: "No hay códigos", next: "c" } ] },
              c: { q: "Si tiene tarjeta de video dedicada y el procesador tiene gráficos integrados, conecta el monitor a la salida de la placa madre. ¿Da imagen?", do: "Retira la tarjeta dedicada o simplemente cambia el cable a la salida integrada para esta prueba.", tip: "Si tu procesador no tiene gráficos integrados (muchos Ryzen y los Intel «F»), salta este paso y sigue al siguiente.", opts: [
                { label: "Sí, por la integrada hay imagen", res: "pc_gpu" },
                { label: "Tampoco, o no tiene integrados", next: "d" } ] },
              d: { q: "Reasienta la RAM y haz clear CMOS: quita la pila de la placa 5 minutos (o usa el jumper indicado). ¿Da imagen ahora?", do: "Hazlo con el equipo desconectado de la corriente. Al volver a arrancar, la BIOS quedará con valores de fábrica.", tip: "Una configuración de memoria inestable (perfil XMP agresivo) deja el equipo sin imagen sin que nada esté «dañado».", opts: [
                { label: "Sí, volvió la imagen", res: "pc_cmos" },
                { label: "Sigue sin imagen", res: "pc_sin_imagen_placa" } ] }
            } },
          { id: "pc_lenta", name: "Está muy lenta", sub: "Tarda en todo, se traba seguido", start: "a",
            nodes: {
              a: { q: "Abre el Administrador de tareas (o Monitor de actividad) y mira qué recurso está al límite: ¿CPU, memoria o disco?", do: "Déjalo abierto un minuto sin tocar nada: el recurso que se mantiene cerca del 100% en reposo marca la ruta del diagnóstico.", tip: "Pregunta también desde cuándo está lenta y si coincide con alguna instalación: el «de repente» y el «poco a poco» apuntan a causas distintas.", opts: [
                { label: "Disco al 100%", next: "b" },
                { label: "CPU al 100%", next: "c" },
                { label: "Memoria casi llena", next: "e" } ] },
              b: { q: "¿El disco es mecánico (HDD) o SSD? Revisa su salud con CrystalDiskInfo o el SMART. ¿Cómo sale?", do: "Fíjate en el estado general y en sectores reasignados o pendientes: cualquier aviso amarillo o rojo es sentencia para un HDD.", tip: "Un HDD «bueno» pero viejo también es lento por diseño: si el equipo trae disco mecánico, el SSD es la mejora número uno, siempre.", opts: [
                { label: "HDD con salud en riesgo o sectores malos", res: "pc_hdd" },
                { label: "Salud buena", res: "pc_inicio" } ] },
              c: { q: "Ordena los procesos por consumo de CPU: ¿qué proceso es el que está al máximo?", do: "Busca el nombre exacto: un proceso del sistema, un programa que el cliente usa, o algo que nadie reconoce.", tip: "Un proceso desconocido consumiendo CPU de forma permanente es la firma típica de malware o de un minero de criptomonedas.", opts: [
                { label: "Uno desconocido o sospechoso", res: "pc_malware_cpu" },
                { label: "Un programa legítimo", next: "d" } ] },
              d: { q: "Revisa las temperaturas con HWMonitor o similar mientras el equipo trabaja. ¿La CPU pasa de 90 °C?", do: "Observa también si la velocidad del procesador (GHz) cae justo cuando la temperatura sube: eso es el freno térmico en acción.", tip: "Pasta térmica seca y disipadores tapados de polvo hacen que un equipo «bueno» rinda como uno viejo.", opts: [
                { label: "Sí, se calienta mucho", res: "pc_temps" },
                { label: "Temperaturas normales", res: "pc_mixto" } ] },
              e: { q: "¿Cuánta RAM tiene instalada y cuánto usa estando «sin hacer nada»?", do: "Míralo en el Administrador de tareas tras 10 minutos de encendida: si en reposo ya va arriba del 85%, cualquier programa la desborda.", tip: "4 GB hoy alcanza apenas para el sistema; 8 GB es el mínimo cómodo y 16 GB el punto dulce para uso general.", opts: [
                { label: "Poca RAM o uso altísimo en reposo", res: "pc_poca_ram" },
                { label: "RAM suficiente y con margen", res: "pc_mixto" } ] }
            } },
          { id: "pc_bsod", name: "Pantalla azul o se reinicia sola", sub: "Fallos que interrumpen el trabajo", start: "a",
            nodes: {
              a: { q: "¿El reinicio o la pantalla azul ocurre en un momento concreto o es totalmente aleatorio?", do: "Pregunta al cliente qué estaba haciendo: jugar o exigir gráficos, siempre el mismo programa, o incluso sin tocar el equipo.", tip: "«Solo cuando juego» y «cuando sea, hasta en reposo» son dos diagnósticos casi opuestos. Esta respuesta los separa.", opts: [
                { label: "Al exigirla: juegos, video, programas pesados", next: "b" },
                { label: "Aleatorio, hasta en reposo", next: "c" } ] },
              b: { q: "Revisa temperaturas bajo carga y reinstala el driver de video con instalación limpia (herramienta DDU en modo seguro). ¿Sigue fallando igual?", do: "Prueba después con la misma actividad que disparaba la falla, el tiempo suficiente para que antes hubiera fallado.", tip: "Anota la temperatura máxima de la GPU: si pasa de 85–90 °C antes de caer, el problema es térmico aunque el driver esté bien.", opts: [
                { label: "Ya no falla", res: "pc_driver" },
                { label: "Sigue fallando", res: "pc_gpu_fuente" } ] },
              c: { q: "Anota el código de la pantalla azul (ejemplo: MEMORY_MANAGEMENT, IRQL_NOT_LESS_OR_EQUAL) o el archivo .sys que menciona. ¿A qué apunta?", do: "El cliente puede fotografiar la pantalla azul la próxima vez. También puedes revisar el historial en el Visor de eventos o con BlueScreenView.", tip: "Un .sys con nombre de un fabricante concreto (red, audio, antivirus) es casi una confesión: ese driver es el culpable.", opts: [
                { label: "Apunta a memoria, o no hay código claro", next: "d" },
                { label: "Nombra un driver o archivo .sys concreto", res: "pc_driver_sys" } ] },
              d: { q: "Corre MemTest86 desde una USB, un módulo de RAM a la vez, varias pasadas completas. ¿Marca errores?", do: "Un solo error ya es diagnóstico: la memoria no debe fallar ni una vez en la prueba. Anota qué módulo y en qué slot falló.", tip: "Es una prueba lenta (puede tardar horas), pero es la única forma de condenar una RAM con certeza en vez de por sospecha.", opts: [
                { label: "Sí, marca errores", res: "pc_ram_danada" },
                { label: "Pasa sin errores", res: "pc_bsod_varios" } ] }
            } }
        ]
      };
/* Lógica del asistente (ámbito propio) */
var wzState = { device: "phone", flow: null, nodeId: null, history: [] };
      var wzBody = document.getElementById("wz-body");
      var wzStatus = document.getElementById("wz-status");
      var wzBtnPhone = document.getElementById("dev-phone");
      var wzBtnPc = document.getElementById("dev-pc");

      function escD(s) {
        return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      }

      function findFlow(device, id) {
        var list = FLOWS[device];
        for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
        return null;
      }

      function setDevice(device) {
        wzState.device = device;
        wzState.flow = null; wzState.nodeId = null; wzState.history = [];
        wzBtnPhone.setAttribute("aria-pressed", device === "phone" ? "true" : "false");
        wzBtnPc.setAttribute("aria-pressed", device === "pc" ? "true" : "false");
        renderSymptoms();
      }

      function renderSymptoms() {
        wzStatus.textContent = "Elige un síntoma para comenzar";
        var html = '<p class="wz-label">¿Qué falla presenta el equipo?</p><div class="symptoms">';
        FLOWS[wzState.device].forEach(function (f) {
          html += '<button type="button" class="symptom" data-flow="' + f.id + '"><span>' + escD(f.name) + '<small>' + escD(f.sub) + "</small></span><span class=\"arr\">→</span></button>";
        });
        html += "</div>";
        wzBody.innerHTML = html;
        var btns = wzBody.querySelectorAll(".symptom");
        for (var i = 0; i < btns.length; i++) {
          btns[i].addEventListener("click", function () { startFlow(this.getAttribute("data-flow")); });
        }
      }

      function startFlow(id) {
        wzState.flow = findFlow(wzState.device, id);
        wzState.nodeId = wzState.flow.start;
        wzState.history = [];
        renderNode();
      }

      function trailHTML(currentLabel) {
        if (!wzState.flow) return "";
        var html = '<div class="trail"><span>' + (wzState.device === "phone" ? "Celular" : "Computadora") + "</span><span>" + escD(wzState.flow.name) + "</span>";
        wzState.history.forEach(function (h) { html += "<span>" + escD(h.label) + "</span>"; });
        if (currentLabel) html += '<span class="cur">' + escD(currentLabel) + "</span>";
        return html + "</div>";
      }

      function actionsHTML(canBack) {
        return '<div class="wz-actions">' +
          '<button type="button" class="ghost" id="wz-back"' + (canBack ? "" : " disabled") + ">← Volver un paso</button>" +
          '<button type="button" class="ghost" id="wz-restart">↺ Empezar otro diagnóstico</button></div>';
      }

      function wireActions() {
        var back = document.getElementById("wz-back");
        var restart = document.getElementById("wz-restart");
        if (back) back.addEventListener("click", goBack);
        if (restart) restart.addEventListener("click", renderSymptomsKeepDevice);
      }

      function renderSymptomsKeepDevice() {
        wzState.flow = null; wzState.nodeId = null; wzState.history = [];
        renderSymptoms();
      }

      function goBack() {
        var prev = wzState.history.pop();
        if (!prev) { renderSymptomsKeepDevice(); return; }
        if (prev.jumpFrom) wzState.flow = findFlow(wzState.device, prev.jumpFrom);
        wzState.nodeId = prev.nodeId;
        renderNode();
      }

      function renderNode() {
        var node = wzState.flow.nodes[wzState.nodeId];
        var step = wzState.history.length + 1;
        wzStatus.innerHTML = "Diagnóstico en curso · <b>Paso " + step + "</b>";
        var html = trailHTML("Paso " + step);
        html += '<div class="step-grid"><div class="step-num">' + step + '</div><div>';
        html += '<p class="step-q">' + escD(node.q) + "</p>";
        html += '<p class="step-do">' + escD(node.do) + "</p>";
        if (node.tip) html += '<p class="tip"><b>Tip de taller</b>' + escD(node.tip) + "</p>";
        html += '<div class="opts">';
        node.opts.forEach(function (o, idx) {
          html += '<button type="button" class="opt' + (idx === 0 ? " primary" : "") + '" data-idx="' + idx + '">' + escD(o.label) + "</button>";
        });
        html += "</div></div></div>";
        html += actionsHTML(wzState.history.length > 0);
        wzBody.innerHTML = html;
        var opts = wzBody.querySelectorAll(".opt");
        for (var i = 0; i < opts.length; i++) {
          opts[i].addEventListener("click", function () { choose(parseInt(this.getAttribute("data-idx"), 10)); });
        }
        wireActions();
      }

      function choose(idx) {
        var node = wzState.flow.nodes[wzState.nodeId];
        var opt = node.opts[idx];
        if (opt.jump) {
          wzState.history.push({ nodeId: wzState.nodeId, label: opt.label, jumpFrom: wzState.flow.id });
          wzState.flow = findFlow(wzState.device, opt.jump);
          wzState.nodeId = wzState.flow.start;
          renderNode();
          return;
        }
        wzState.history.push({ nodeId: wzState.nodeId, label: opt.label, q: node.q });
        if (opt.res) { renderResult(opt.res); return; }
        wzState.nodeId = opt.next;
        renderNode();
      }

      function renderResult(resId) {
        var r = R[resId];
        wzStatus.innerHTML = "Diagnóstico <b>completado</b>";
        var html = trailHTML("Diagnóstico");
        html += '<div class="result"><span class="r-tag">Causa probable</span>';
        html += "<h3>" + escD(r.t) + "</h3>";
        html += "<p><b>Por qué:</b> " + escD(r.c) + "</p>";
        html += "<p><b>Qué hacer:</b> " + escD(r.a) + "</p>";
        html += '<div class="meta"><span>Nivel: ' + escD(r.n) + "</span><span>Tiempo estimado: " + escD(r.time) + "</span></div>";
        if (wzState.history.length) {
          html += '<div class="route"><details><summary>Ver la ruta que seguí (' + wzState.history.length + " respuestas)</summary><ol>";
          wzState.history.forEach(function (h) {
            html += "<li>" + (h.q ? "<b>" + escD(h.q) + "</b> → " : "Salto de flujo → ") + escD(h.label) + "</li>";
          });
          html += "</ol></details></div>";
        }
        html += "</div>";
        html += actionsHTML(true);
        wzBody.innerHTML = html;
        wireActions();
      }

      wzBtnPhone.addEventListener("click", function () { setDevice("phone"); });
      wzBtnPc.addEventListener("click", function () { setDevice("pc"); });
      renderSymptoms();
})();
