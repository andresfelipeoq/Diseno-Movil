"use strict";

const modulos = [
  { titulo: "Introducción al Diseño Centrado en el Usuario para Aplicaciones Móviles", resumen: "Conceptos, principios y buenas prácticas", lab: "dcu",
    temas: [
      { t: "Conceptos fundamentales del diseño centrado en el usuario",
        q: "El diseño centrado en el usuario (DCU) es un enfoque en el que las decisiones de diseño parten de las necesidades, el contexto y las limitaciones de las personas reales que usarán el producto, y no de las preferencias del equipo. Se desarrolla en ciclos: comprender al usuario, definir el problema, idear soluciones, prototipar y evaluar. En móvil el contexto pesa mucho: se usa de pie, con una mano, bajo el sol, con interrupciones y con conexión variable.",
        p: "Una app bonita que no resuelve un problema real se desinstala en días. El DCU reduce el riesgo de construir lo que nadie necesita, disminuye costos de rediseño y aumenta la retención. Cada euro invertido en entender al usuario antes de programar evita muchos más en correcciones posteriores.",
        f: "Desde 2027 el diseño incorpora personalización asistida por IA, interfaces que cambian según el contexto y diseño ético que considera privacidad, bienestar digital y sostenibilidad. El diseñador será quien guía y valida lo que la IA propone, siempre con personas reales en el centro.",
        c: "Ciclo del DCU\n1. Empatizar  -> entrevistas, observación\n2. Definir    -> problema y personas\n3. Idear      -> bocetos, alternativas\n4. Prototipar -> versión navegable\n5. Probar     -> usuarios reales, mejora" },
      { t: "Principios de diseño de interfaces móviles y buenas prácticas",
        q: "Son criterios probados para que una interfaz sea clara y cómoda: jerarquía visual, consistencia, retroalimentación inmediata ante cada acción, simplicidad, prevención de errores, reconocimiento antes que recuerdo y áreas táctiles de al menos 44 a 48 píxeles. Se apoyan en las heurísticas de Nielsen, en Material Design 3 y en las Human Interface Guidelines de Apple. En móvil se prioriza la zona del pulgar, donde caen los controles más usados.",
        p: "Los usuarios deciden en segundos si una app es confiable. Seguir principios probados reduce errores, tiempo de aprendizaje y llamadas a soporte, y permite que equipos grandes mantengan una experiencia coherente.",
        f: "Se consolidan los sistemas de diseño con componentes vivos conectados al código, la interacción por voz, gestos y respuesta háptica, y la interfaz espacial en gafas y dispositivos de realidad mixta. Los principios no cambian, pero se aplican a medios nuevos.",
        c: "Buenas prácticas rápidas\n- Una acción principal por pantalla\n- Botones de 48 px mínimo\n- Texto de 16 px o más\n- Mensajes de error que explican la solución\n- Acciones frecuentes al alcance del pulgar" }
    ] },
  { titulo: "Diseño de Interfaces Móviles Intuitivas y Atractivas", resumen: "Elementos, color, tipografía, usabilidad y accesibilidad", lab: "contraste",
    temas: [
      { t: "Elementos de diseño, colores y tipografía",
        q: "Los elementos de diseño son los bloques visuales: espacio en blanco, líneas, formas, iconos, imágenes, botones y tarjetas. El color comunica marca y estado (éxito, alerta, error) y se organiza con una paleta primaria, secundaria y neutros, siguiendo la regla 60-30-10. La tipografía define la voz del producto y la legibilidad: se usan pocas familias, una escala de tamaños coherente y un interlineado de alrededor de 1.5.",
        p: "El aspecto visual genera confianza antes de que el usuario lea una sola palabra. Un color con poco contraste o una letra diminuta convierten una buena idea en un producto frustrante, y la coherencia visual hace que la app parezca profesional.",
        f: "Los tokens de diseño permiten cambiar color, tipografía y espacios en toda la app desde un solo lugar. Las fuentes variables, los temas dinámicos que se adaptan al fondo de pantalla del usuario y los modos claro, oscuro y de alto contraste serán estándar.",
        c: "/* Tokens de diseño */\n:root{\n  --color-primario:#00E5FF;\n  --espacio-m:16px;\n  --texto-base:16px;\n  --radio:12px;\n}" },
      { t: "Usabilidad y accesibilidad en interfaces móviles",
        q: "La usabilidad mide qué tan fácil, rápido y agradable es completar una tarea. La accesibilidad garantiza que también puedan usarla personas con discapacidad visual, auditiva, motriz o cognitiva, o en situaciones temporales como una mano ocupada. Se apoya en las pautas WCAG: contraste mínimo de 4.5 a 1 para texto normal, textos alternativos en imágenes, compatibilidad con lectores de pantalla como TalkBack y VoiceOver y soporte para texto ampliado.",
        p: "Cientos de millones de personas viven con alguna discapacidad y todos tenemos limitaciones en algún momento. Además, en muchos países la accesibilidad es una obligación legal, y una app accesible suele ser más clara para todos.",
        f: "Las normativas serán más estrictas, las herramientas automáticas detectarán fallos de accesibilidad mientras se diseña y los lectores de pantalla con IA describirán imágenes y contextos. Prueba el verificador de contraste de este módulo.",
        c: "<button aria-label=\"Cerrar ventana\">\n  <svg aria-hidden=\"true\">...</svg>\n</button>\n<img src=\"mapa.png\" alt=\"Mapa con tres sucursales\">" }
    ] },
  { titulo: "Adaptabilidad Multiplataforma en el Diseño Móvil", resumen: "Responsive y consistencia entre plataformas", lab: "responsive",
    temas: [
      { t: "Diseño responsive y adaptabilidad a dispositivos y pantallas",
        q: "Es diseñar para que la interfaz se acomode a teléfonos pequeños, teléfonos grandes, plegables, tabletas, relojes y ventanas divididas, tanto en vertical como en horizontal. Se logra con cuadrículas flexibles, unidades relativas, puntos de quiebre, clases de tamaño de ventana y componentes que cambian de forma según el espacio, por ejemplo una barra inferior en teléfono y un riel lateral en tableta.",
        p: "Existen miles de combinaciones de pantalla y los usuarios cambian de dispositivo con frecuencia. Una interfaz que se rompe en un plegable o en una tableta pierde usuarios, calificaciones y ventas, y en Android ya es una recomendación de calidad adaptar la app a pantallas grandes.",
        f: "Los plegables, los enrollables y las ventanas flotantes se vuelven comunes, y la computación espacial añade profundidad como nueva dimensión del diseño. Diseñar por componentes adaptables en lugar de por pantallas fijas será la forma de trabajar.",
        c: ".contenido{\n  display:grid;\n  grid-template-columns:repeat(auto-fit,minmax(160px,1fr));\n  gap:12px;\n}\n@media (min-width:600px){ nav{ position:static; } }" },
      { t: "Interfaces consistentes y coherentes entre plataformas",
        q: "La consistencia significa que el producto se siente como una sola marca en Android, iOS y web, pero respeta las costumbres de cada sistema: el gesto de volver, la ubicación de las pestañas, los diálogos y las fuentes del sistema. Se consigue con un sistema de diseño compartido, tokens, una biblioteca de componentes y documentación, y decidiendo con criterio dónde unificar y dónde adaptarse a la plataforma.",
        p: "Un usuario que cambia de dispositivo espera reconocer la app y no volver a aprender. La coherencia reduce el trabajo del equipo, acelera el desarrollo y evita errores de interpretación entre diseño y programación.",
        f: "Los sistemas de diseño se conectan directamente con el código y con generadores asistidos por IA que producen pantallas respetando las reglas de la marca. El reto será mantener identidad propia sin romper las convenciones de cada plataforma.",
        c: "Regla práctica\nUnificar:  marca, color, iconos, tono, flujos\nAdaptar:   navegación, gestos, diálogos, tipografía del sistema" }
    ] },
  { titulo: "Prototipado e Iteración en el Diseño de Interfaces Móviles", resumen: "Herramientas, técnicas y pruebas de usabilidad", lab: "prototipo",
    temas: [
      { t: "Herramientas y técnicas de prototipado interactivo",
        q: "Un prototipo es una versión simulada del producto que permite probar ideas antes de programarlas. Va desde bocetos en papel y wireframes de baja fidelidad hasta prototipos de alta fidelidad con animaciones y datos, creados en herramientas como Figma, Adobe XD alternativas, Framer o ProtoPie, o incluso en código con Flutter o SwiftUI. La técnica del Mago de Oz simula funciones complejas con una persona detrás de escena.",
        p: "Corregir una idea en un prototipo cuesta minutos; corregirla en producción cuesta semanas. Prototipar alinea al equipo, permite mostrar la visión a clientes e inversionistas y descubre problemas de flujo muy temprano.",
        f: "La IA generará prototipos navegables a partir de descripciones y bocetos, y el paso de diseño a código será casi inmediato. Eso hará más importante la habilidad de formular buenas preguntas y evaluar con usuarios reales.",
        c: "Niveles de fidelidad\nBaja   -> papel, cajas grises (minutos)\nMedia  -> wireframes con flujo (horas)\nAlta   -> colores, animación, datos (días)" },
      { t: "Pruebas de usabilidad y corrección de problemas",
        q: "Consiste en observar a personas reales intentando completar tareas en el prototipo mientras piensan en voz alta. Se registran éxito de la tarea, tiempo, errores y comentarios. Con cinco participantes por ronda se detecta la mayoría de los problemas graves. Cada hallazgo se clasifica por severidad y se corrige antes de la siguiente iteración. Pruebas remotas, pruebas A/B y mapas de calor complementan el método.",
        p: "Lo que parece obvio para quien diseña casi nunca lo es para quien usa. Las pruebas ofrecen evidencia en lugar de opiniones y permiten priorizar qué arreglar primero.",
        f: "Se extenderán las pruebas remotas moderadas y no moderadas con análisis automático de grabaciones, detección de frustración por gestos y seguimiento ocular con la cámara, siempre con consentimiento informado.",
        c: "Plantilla de hallazgo\nTarea: pagar el pedido\nProblema: no se encuentra el botón\nSeveridad: alta (3 de 5 usuarios fallaron)\nCorrección: subir el botón y darle contraste" }
    ] },
  { titulo: "Investigación de Experiencia de Usuario en Aplicaciones Móviles", resumen: "Métodos de investigación, datos y feedback", lab: "sus",
    temas: [
      { t: "Métodos de investigación y análisis de necesidades",
        q: "La investigación de experiencia de usuario reúne métodos cualitativos (entrevistas, observación en contexto, estudios de diario, clasificación de tarjetas) y cuantitativos (encuestas, analítica, pruebas A/B). Sus resultados se convierten en personas, mapas de empatía, mapas del recorrido del usuario y trabajos por hacer, que guían las decisiones de diseño.",
        p: "Sin investigación el equipo diseña con suposiciones. Conocer necesidades, motivaciones y frustraciones permite priorizar funciones valiosas y evitar desarrollos costosos que nadie utiliza.",
        f: "Las entrevistas se transcribirán y resumirán con IA, y aparecerán usuarios sintéticos para explorar hipótesis. Aun así, nada reemplaza hablar con personas reales; la IA acelera el análisis, no sustituye el contacto humano.",
        c: "Pregunta de entrevista (buena)\n\"Cuéntame la última vez que pediste comida desde el celular.\"\n\nPregunta (mala)\n\"¿Te gustaría una función de favoritos?\"" },
      { t: "Uso de datos y feedback para mejorar la experiencia",
        q: "Combina métricas de comportamiento (retención, embudos de conversión, tiempo en tarea, abandono) con opiniones directas (calificaciones en tiendas, encuestas dentro de la app, soporte) y puntajes estandarizados como SUS para usabilidad, NPS para recomendación y CSAT para satisfacción. Los datos muestran qué pasa y el feedback explica por qué.",
        p: "Las decisiones basadas en datos mejoran de forma continua el producto y permiten demostrar el valor del diseño ante el negocio. Medir también evita confiar en la opinión de la persona más ruidosa del equipo.",
        f: "Habrá analítica que respeta la privacidad, procesada en el dispositivo y con consentimiento claro, además de paneles con IA que detectan puntos de abandono y sugieren experimentos. La ética en el uso de datos será parte del trabajo diario.",
        c: "Puntaje SUS\n68 = promedio de la industria\n80+ = muy bueno\n<50 = problemas serios de usabilidad" }
    ] },
  { titulo: "Proyecto Final de Diseño de Experiencia de Usuario en Aplicaciones Móviles", resumen: "Aplicación práctica, presentación y evaluación", lab: "proyecto",
    temas: [
      { t: "Aplicación práctica: diseño de una app centrada en el usuario",
        q: "El proyecto final recorre todo el proceso: elegir un problema real, investigar con entrevistas, definir personas y recorrido, proponer ideas, crear un prototipo navegable, probarlo con usuarios, iterar y documentar las decisiones. El producto puede ser una app de salud, movilidad, educación, finanzas personales o impacto social.",
        p: "Es el momento de integrar los módulos y construir evidencia de tu capacidad. Un caso de estudio bien contado, con problema, proceso, resultados y aprendizajes, es la pieza más valiosa de un portafolio de diseño.",
        f: "Los equipos esperarán que sepas usar herramientas con IA para acelerar, y que puedas justificar con datos por qué tomaste cada decisión. La capacidad de comunicar el proceso será tan importante como el resultado visual.",
        c: "Estructura del caso de estudio\n1. Problema y contexto\n2. Investigación y hallazgos\n3. Personas y recorrido\n4. Ideación y decisiones\n5. Prototipo e iteraciones\n6. Resultados y aprendizajes" },
      { t: "Presentación y evaluación del proyecto final",
        q: "La presentación demuestra tus habilidades: se explica el problema, se muestra el proceso, se hace una demostración del prototipo y se presentan métricas de las pruebas. Se evalúa con una rúbrica que considera la investigación, la calidad visual, la usabilidad, la accesibilidad, la iteración y la claridad al comunicar.",
        p: "Saber presentar es parte del diseño: una buena solución mal explicada no se aprueba ni se desarrolla. Prepararte con una narrativa clara aumenta tus opciones profesionales.",
        f: "Los portafolios serán interactivos, con prototipos incrustados y videos cortos, y los procesos de selección valorarán la reflexión crítica sobre el uso de la IA en el proceso de diseño.",
        c: "Guion de 5 minutos\n0:00 Problema   0:45 Usuarios   1:30 Proceso\n2:30 Demo      4:00 Resultados   4:40 Aprendizajes" }
    ] }
];

const $ = (s, r = document) => r.querySelector(s);
const esc = s => { const d = document.createElement("div"); d.textContent = s; return d.innerHTML; };

/* ===== Laboratorios ===== */
const labs = {
  dcu(b) {
    const f = [
      ["Empatizar", "Entrevista, observa y escucha. Meta: comprender qué siente, hace y necesita la persona en su contexto real."],
      ["Definir", "Resume lo aprendido en una frase: la persona necesita X porque Y. Crea una persona y un mapa del recorrido."],
      ["Idear", "Genera muchas ideas sin juzgar con lluvia de ideas y bocetos rápidos. Después selecciona con criterios."],
      ["Prototipar", "Construye algo barato y navegable para poder probar la idea sin programarla."],
      ["Probar", "Observa a usuarios reales con el prototipo, mide, aprende y vuelve a la fase que haga falta."]
    ];
    let i = 0;
    b.innerHTML = "<h3>Laboratorio: recorre el ciclo del DCU</h3><div class='chips'></div><div class='meter'><span id='dm'></span></div><div class='out'></div><div class='chips' style='margin-top:10px'><button class='chip' type='button' id='dp'>Anterior</button><button class='chip on' type='button' id='dn'>Siguiente</button></div>";
    const chips = $(".chips", b);
    f.forEach((x, k) => { const c = document.createElement("button"); c.className = "chip"; c.type = "button"; c.textContent = (k + 1) + ". " + x[0]; c.onclick = () => { i = k; pinta(); }; chips.appendChild(c); });
    const pinta = () => {
      chips.querySelectorAll(".chip").forEach((c, k) => c.classList.toggle("on", k === i));
      $("#dm", b).style.width = ((i + 1) / f.length * 100) + "%";
      $(".out", b).innerHTML = "<strong>" + f[i][0] + "</strong><br>" + f[i][1];
    };
    $("#dp", b).onclick = () => { i = (i + f.length - 1) % f.length; pinta(); };
    $("#dn", b).onclick = () => { i = (i + 1) % f.length; pinta(); };
    pinta();
  },
  contraste(b) {
    b.innerHTML = "<h3>Laboratorio: verificador de contraste WCAG</h3><div class='row2'><label>Texto <input type='color' id='fg' value='#0b2530'></label><label>Fondo <input type='color' id='bgc' value='#00e5ff'></label><label>Tamaño <select id='sz'><option value='16'>Normal (16 px)</option><option value='24'>Grande (24 px)</option></select></label></div><div class='sample' id='sm'>Texto de ejemplo para tu app móvil</div><div class='out' id='res'></div>";
    const lum = h => { const c = [1, 3, 5].map(i => { let v = parseInt(h.substr(i, 2), 16) / 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
    const act = () => {
      const fg = $("#fg", b).value, bg = $("#bgc", b).value, sz = +$("#sz", b).value;
      const a = lum(fg), c = lum(bg), r = (Math.max(a, c) + .05) / (Math.min(a, c) + .05);
      const sm = $("#sm", b); sm.style.color = fg; sm.style.background = bg; sm.style.fontSize = sz + "px";
      const min = sz >= 24 ? 3 : 4.5, minAAA = sz >= 24 ? 4.5 : 7;
      const bd = (t, ok) => "<span class='badge " + (ok ? "pass" : "fail") + "'>" + t + (ok ? " cumple" : " no cumple") + "</span>";
      $("#res", b).innerHTML = "Relación de contraste: <b>" + r.toFixed(2) + " a 1</b><br>" + bd("AA", r >= min) + bd("AAA", r >= minAAA);
    };
    b.querySelectorAll("input,select").forEach(e => e.addEventListener("input", act)); act();
  },
  responsive(b) {
    const d = { "Teléfono": [300, 1, "bottom", "barra inferior"], "Plegable": [440, 2, "bottom", "barra inferior y dos columnas"], "Tableta": [600, 3, "side", "riel lateral y tres columnas"], "Escritorio": [780, 4, "side", "menú lateral y cuatro columnas"] };
    b.innerHTML = "<h3>Laboratorio: un diseño, cuatro dispositivos</h3><div class='chips'></div><div class='frame bottom' id='fr'><div class='nav'><span>Inicio</span><span>Buscar</span><span>Perfil</span></div><div class='content'></div></div><div class='out' id='fo'></div>";
    const fr = $("#fr", b);
    $(".content", fr).innerHTML = [1, 2, 3, 4, 5, 6, 7, 8].map(n => "<div>Tarjeta " + n + "</div>").join("");
    Object.keys(d).forEach((k, n) => {
      const c = document.createElement("button"); c.className = "chip" + (n === 0 ? " on" : ""); c.type = "button"; c.textContent = k;
      c.onclick = () => { b.querySelectorAll(".chip").forEach(x => x.classList.remove("on")); c.classList.add("on"); aplica(k); };
      $(".chips", b).appendChild(c);
    });
    const aplica = k => { const v = d[k]; fr.style.width = Math.min(v[0], b.clientWidth - 36) + "px"; fr.style.setProperty("--cols", v[1]); fr.className = "frame " + v[2]; $("#fo", b).textContent = k + ": " + v[3] + "."; };
    aplica("Teléfono");
  },
  prototipo(b) {
    const pant = {
      inicio: ["Tienda", "Zapatillas Aero", [["Ver producto", "producto"]]],
      producto: ["Zapatillas Aero", "Talla 40, color turquesa", [["Agregar al carrito", "carrito"], ["Volver", "inicio"]]],
      carrito: ["Carrito", "1 artículo", [["Pagar", "fin"], ["Volver", "producto"]]],
      fin: ["Compra lista", "Gracias por tu compra", [["Reiniciar", "inicio"]]]
    };
    let cur = "inicio", toques = 0, perdidos = 0;
    b.innerHTML = "<h3>Laboratorio: prototipo navegable</h3><p>Completa una compra. Mide toques y errores como en una prueba de usabilidad.</p><div class='proto' id='pr'></div><div class='out' id='st'></div>";
    const pr = $("#pr", b);
    const pinta = () => {
      const p = pant[cur];
      pr.innerHTML = "<h3>" + p[0] + "</h3><p>" + p[1] + "</p>" + p[2].map(x => "<button class='chip on' type='button' data-go='" + x[1] + "' style='margin:6px 3px'>" + x[0] + "</button>").join("");
      $("#st", b).innerHTML = "Toques: <b>" + toques + "</b> (meta: 3). Toques perdidos: <b>" + perdidos + "</b>." + (cur === "fin" ? (toques <= 3 ? " <span class='ok'>Flujo eficiente.</span>" : " <span class='warn'>Flujo con pasos extra.</span>") : "");
    };
    pr.addEventListener("click", e => {
      const g = e.target.dataset && e.target.dataset.go;
      if (g) { toques++; if (g === "inicio" && cur === "fin") { toques = 0; perdidos = 0; } cur = g; } else perdidos++;
      pinta();
    });
    pinta();
  },
  sus(b) {
    const pr = ["Creo que usaría esta app con frecuencia", "La encontré innecesariamente compleja", "Me pareció fácil de usar", "Necesitaría ayuda técnica para usarla", "Las funciones están bien integradas", "Hay demasiada inconsistencia", "La mayoría aprendería a usarla rápido", "La encontré muy incómoda", "Me sentí seguro al usarla", "Necesité aprender mucho antes de empezar"];
    b.innerHTML = "<h3>Laboratorio: calculadora SUS (1 = en desacuerdo, 5 = de acuerdo)</h3>" + pr.map((t, i) => "<div class='sus'><span>" + (i + 1) + ". " + t + "</span><input type='range' min='1' max='5' value='3' data-i='" + i + "' aria-label='Pregunta " + (i + 1) + "'></div>").join("") + "<div class='meter'><span id='sm2'></span></div><div class='out' id='so'></div>";
    const act = () => {
      let s = 0; b.querySelectorAll("input").forEach((x, i) => { const v = +x.value; s += i % 2 === 0 ? v - 1 : 5 - v; });
      const p = s * 2.5; $("#sm2", b).style.width = p + "%";
      $("#so", b).innerHTML = "Puntaje SUS: <b>" + p.toFixed(1) + "</b> de 100. " + (p >= 80 ? "<span class='ok'>Excelente usabilidad.</span>" : p >= 68 ? "<span class='ok'>Por encima del promedio.</span>" : p >= 50 ? "<span class='warn'>Mejorable.</span>" : "<span class='warn'>Problemas serios de usabilidad.</span>");
    };
    b.addEventListener("input", act); act();
  },
  proyecto(b) {
    const it = ["Elegir un problema real", "Entrevistar al menos 5 personas", "Definir persona y recorrido del usuario", "Bocetar y comparar ideas", "Crear un prototipo navegable", "Verificar contraste y accesibilidad", "Probar con 5 usuarios y registrar hallazgos", "Iterar y documentar cambios", "Armar el caso de estudio y la presentación"];
    b.innerHTML = "<h3>Laboratorio: lista de entrega del proyecto</h3><div class='meter'><span id='pm'></span></div><p id='pt'></p>" + it.map((t, i) => "<label class='check'><input type='checkbox' data-i='" + i + "'>" + t + "</label>").join("");
    const act = () => { const n = b.querySelectorAll("input:checked").length; $("#pm", b).style.width = (n / it.length * 100) + "%"; $("#pt", b).textContent = n + " de " + it.length + " pasos" + (n === it.length ? ". Proyecto listo para presentar." : "."); };
    b.addEventListener("change", act); act();
  }
};

/* ===== Construcción ===== */
const acc = $("#accordion"), abiertos = new Set();
modulos.forEach((m, i) => {
  const s = document.createElement("article"); s.className = "module";
  const th = m.temas.map(t => "<div class='topic' data-text='" + esc(t.t + " " + t.q).toLowerCase().replace(/'/g, "") + "'><h3>" + esc(t.t) + "</h3><h4>Qué es</h4><p>" + esc(t.q) + "</p><h4>Por qué es importante</h4><p>" + esc(t.p) + "</p><h4>Futuro</h4><p>" + esc(t.f) + "</p><h4>Ejemplo</h4><pre>" + esc(t.c) + "</pre></div>").join("");
  s.innerHTML = "<button class='mod-btn' type='button' aria-expanded='false'><span class='num'>" + (i + 1) + "</span><span class='mod-title'>Módulo " + (i + 1) + ": " + esc(m.titulo) + "<small>" + esc(m.resumen) + "</small></span><span class='chev'>&#9662;</span></button><div class='panel'><div class='panel-in'><div class='panel-body'>" + th + "<div class='lab'></div></div></div></div>";
  acc.appendChild(s);
  labs[m.lab]($(".lab", s));
  $(".mod-btn", s).onclick = () => alternar(s, i);
});

function alternar(s, i, f) {
  const a = f === undefined ? !s.classList.contains("open") : f;
  s.classList.toggle("open", a);
  $(".mod-btn", s).setAttribute("aria-expanded", a);
  a ? abiertos.add(i) : abiertos.delete(i);
  $("#progText").textContent = abiertos.size + " de " + modulos.length + " módulos abiertos";
  $("#progBar").style.width = (abiertos.size / modulos.length * 100) + "%";
}
const mods = () => Array.from(document.querySelectorAll(".module"));
$("#expandAll").onclick = () => mods().forEach((s, i) => alternar(s, i, true));
$("#collapseAll").onclick = () => mods().forEach((s, i) => alternar(s, i, false));
$("#search").oninput = e => {
  const q = e.target.value.trim().toLowerCase(); let tot = 0;
  mods().forEach((s, i) => { let v = 0;
    s.querySelectorAll(".topic").forEach(t => { const ok = !q || t.dataset.text.includes(q); t.style.display = ok ? "" : "none"; if (ok) v++; });
    s.style.display = v ? "" : "none"; tot += v; if (q && v) alternar(s, i, true); });
  $("#noResult").hidden = tot > 0;
};

/* ===== Efectos ===== */
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } }), { threshold: .1 }) : null;
mods().forEach(s => io ? io.observe(s) : s.classList.add("show"));

document.querySelectorAll("[data-n]").forEach(el => {
  const fin = +el.dataset.n; let n = 0;
  const id = setInterval(() => { n++; el.textContent = n; if (n >= fin) clearInterval(id); }, 120);
});

const frases = ["Android e iOS", "plegables y tabletas", "gafas y relojes", "todas las personas"];
let fi = 0, ci = 0, borrando = false;
(function escribir() {
  const el = $("#typed"), f = frases[fi];
  ci += borrando ? -1 : 1; el.textContent = f.slice(0, ci);
  let w = borrando ? 40 : 90;
  if (!borrando && ci === f.length) { borrando = true; w = 1400; }
  else if (borrando && ci === 0) { borrando = false; fi = (fi + 1) % frases.length; w = 300; }
  setTimeout(escribir, w);
})();

$("#theme").onclick = () => {
  const r = document.documentElement, osc = r.dataset.theme === "dark";
  r.dataset.theme = osc ? "light" : "dark";
  $("#theme").textContent = osc ? "Modo oscuro" : "Modo claro";
};
