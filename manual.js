// ═══════════════════════════════════════════════════════════════════════
//  Gastos Adorno · manual.js — Manual de uso (overlay 📖, autoinyectable)
//  🚨 REGLA: cada vez que se agrega o cambia una función del módulo,
//  actualizar la sección correspondiente acá (y bump del ?v= en index.html).
// ═══════════════════════════════════════════════════════════════════════

function _mEsc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function _manualSecciones() {
  return [
    { icon: '🧭', titulo: 'La barra de arriba', desc: 'Es igual en todos los módulos: mismo lugar para cada cosa y el color de la moneda del módulo (el mismo del Hub).',
      pasos: ['A la izquierda, la moneda y el nombre del módulo. En la computadora, tocando el nombre (Gastos ▾) se abre la lista para pasar a otro módulo; al final de esa lista está «Volver al Hub».', 'Al lado van los apartados (Planilla, A mano, Bolsas, Año): son íconos; al pasar el mouse aparece el nombre, y el apartado en el que estás queda marcado en blanco con su nombre.', 'En el celular: los apartados están adentro del botón ☰; a la vista queda 🏠 Hub (volver al Hub).', 'En la pestaña del navegador se ve la versión del módulo (por ejemplo «v44»). Si Gastos está instalado como app, la barra de la ventana muestra el nombre y la versión, por ejemplo «Gastos Adorno · v44»; si es una versión de prueba agrega « · PRUEBA». Si aparece abajo el cartel «Hay una versión nueva», tocá Actualizar.', 'Para cerrar la sesión: volvé al Hub y tocá 👤 (arriba) → Salir; se cierra en todos los módulos. En los módulos no hay botón de Salir.', '¿Dudas? Preguntale a Clodi (el botón de abajo a la derecha): sabe todo lo que dice este manual.', 'Para hablarle a Clodi: mantené apretado el micrófono mientras hablás (con el dedo, con el clic o con la barra espaciadora) y al soltarlo se manda la pregunta. Aunque hagas una pausa, no se corta mientras lo tengas apretado.', 'En el iPhone el micrófono abre el teclado: se dicta con el 🎤 del teclado y se manda con retorno.', 'Si lo que preguntás se hace en otro módulo, Clodi te lo dice y muestra el botón «Ir a … →» para ir directo; si le pedís «llevame a…», te lleva sola cuando termina de hablar.', 'Si algo falla, el aviso sale en un cartel rojo arriba que no se cierra solo: se cierra con la ✕. Explica el problema en castellano; si hace falta el error original para soporte, está en «Ver detalle técnico».'] },
    { icon: '🔑', titulo: 'Permisos: qué puede hacer cada uno', desc: 'Lo maneja administración en el Hub (ícono de persona → Permisos): cada función de Gastos puede estar Habilitada, Pide permiso u Oculta para cada perfil.',
      pasos: ['Las funciones: ver la planilla del mes (sueldos incluidos) · cargar a mano un gasto sin factura · borrar renglones cargados a mano · cargar y borrar facturas de bolsas · abrir el PDF de la factura (📄) · ver el resumen del año · cerrar el mes de un local · reabrir un mes cerrado.', 'Habilitada: se usa normal. Oculta: el botón o el apartado no aparece. Pide permiso: se ve, pero al usarlo se abre «Pedir autorización» y tiene que poner su usuario y su clave una persona que tenga esa función habilitada (hoy, administración). Las cuentas de los locales y de la oficina nunca autorizan. No queda abierto en esta computadora.', 'Para mirar alcanza con autorizar una vez: vale hasta que se recarga la página. Para grabar se pide cada vez, y queda anotado quién autorizó.', 'La base también lo controla: aunque alguien fuerce la pantalla, no se graba nada sin el permiso.', 'Si algo no aparece o pide autorización, es por el perfil: se cambia en el Hub, no acá.', '👁 Ver como (solo JP, desde el Hub): JP puede entrar al módulo viendo lo que ve otra cuenta. Es solo lectura: arriba aparece el cartel «Viendo como…» con Salir y no se graba nada. Si a esa cuenta una función le pide permiso, se abre la misma ventana de «Pedir autorización» que le aparecería, con un aviso de solo lectura: no se valida ninguna clave.', '📷 Registra quién: si JP marcó una función con «📷 Registra quién» en el Hub, al usarla se pide quién la está haciendo (por la cara, o tocando tu nombre en la lista); con usuario personal se anota solo. Si además pide autorización, primero autoriza la otra persona y después se pregunta quién lo hace. Si cerrás esa ventana, no se hace. No se guarda ninguna foto: queda el nombre, la hora y qué se hizo, y JP lo ve en Hub → Permisos → Registro.', '📷 Cámara y fichador: en las computadoras donde corre el fichador por cámara (terminales de los locales, oficina, depósito), cuando hace falta ver la cara el sistema le pide al fichador que suelte la cámara un momento y se la devuelve al terminar: no hay que hacer nada. Si igual dice que la cámara está ocupada, en el ícono del fichador (abajo a la derecha, al lado del reloj) tocá Pausar, probá de nuevo y después tocá Seguir. Si la cara no se lee, siempre queda la lista para tocar tu nombre.'] },
    { icon: '📊', titulo: 'Tablas tipo Excel', desc: 'Todas las tablas del módulo funcionan igual que en Excel.',
      pasos: ['Títulos fijos: al bajar por una tabla larga, la fila de títulos queda siempre arriba, así se sabe qué es cada columna.', 'Renglones alternados: las filas se pintan una sí y una no para leerlas más fácil. La fila que está bajo el mouse se resalta.', 'Ordenar: tocar el título de una columna ordena de menor a mayor; tocarlo de nuevo, de mayor a menor; una tercera vez, vuelve al orden original. Las fechas se ordenan como fechas y los importes como números.', 'Filtrar: el embudito al lado de cada título abre un menú para buscar dentro de esa columna, elegir qué valores mostrar (como los filtros de Excel) o poner un «desde/hasta» en fechas e importes. Arriba de la tabla aparece «Mostrando X de Y» con el botón «Quitar filtros». Si la columna tiene más de 300 valores distintos, la lista muestra los primeros 300, pero el buscador del menú busca en todos: escribiendo parte del valor aparece aunque no estuviera entre los primeros.', 'Ocultar columnas: en el mismo menú, «Ocultar columna». Para volver a verlas: «Mostrar» en la barrita de arriba de la tabla, o «Columnas» en el menú de cualquier título. Las columnas ocultas se recuerdan en esa computadora.', 'Agrandar o achicar columnas: arrastrar el borde derecho del título. Doble clic en ese borde (o «Anchos automáticos» en el menú) vuelve al ancho normal. Los anchos también se recuerdan en esa computadora.', 'Los filtros y el orden duran mientras la página esté abierta; al recargarla, la tabla vuelve a mostrarse completa.', 'En la planilla del mes y en el resumen del año, ordenar y filtrar funciona adentro de cada local y cada categoría: los renglones de local y de categoría, y el TOTAL, quedan fijos en su lugar y sus subtotales no cambian al filtrar.'] },
    {
      icon: '🔐', titulo: 'Entrar una sola vez',
      desc: 'La sesión se comparte entre todos los módulos del sistema.',
      pasos: [
        'En el Hub, con el ícono 👤, ingresás con tu usuario y podés tildar "Confiar en esta computadora": después entrás a todos los módulos sin volver a escribir la clave.',
        'Código del celular (doble factor): si sos admin o directora y lo activaste en el Hub (panel de sesión, "Código del celular al entrar"), en cada computadora te pide, después de la clave, el código de 6 números de la app de autenticación del celular (Google o Microsoft Authenticator), y después una vez cada 30 días. En el celular registrado con "Entrar con la cara en este equipo" no hace falta ni clave ni código: te pide la cara (o la huella) al abrir. Si cambiás o perdés el celular, avisale a JP para darlo de baja.',
        'La sesión se cierra desde el Hub (👤 → Salir) y se cierra en todos los módulos.',
      ],
    },
    {
      icon: '📒', titulo: 'Planilla · de dónde sale cada renglón',
      desc: 'Es la misma pirámide de siempre: Unidad → Categoría → renglón. La diferencia es que casi nada se tipea: el módulo la ARMA cada vez que la abrís.',
      pasos: [
        '📄 Facturas: entran solas desde Compras cuando al contabilizar se tildó "Va a la planilla de gastos". Traen período (mes de consumo), unidad, categoría e importe. Tocando el 📄 del renglón se abre el PDF de la factura. Si algo está mal, se corrige en Compras (✏ desde 📄 Comprobantes), no acá.',
        '👥 Sueldos Banco / Sueldos (GNC) / Honorarios: salen de Colaboradores por local y período. Administración = Directora + JP.',
        '🏛 IIBB, cargas sociales, impuesto al débito/crédito: salen del módulo Impuestos, ya repartidos por unidad con su regla.',
        '✍️ Lo cargado a mano en la pestaña "A mano" (resúmenes de tarjetas, banco, GNC sin comprobante).',
        '🛍 Bolsas: prorrateo automático de las facturas del año por la venta de cada local.',
        'Pasando el mouse por la columna del detalle se ve el cálculo o el motivo de cada renglón.',
        'Los años 2023, 2024 y 2025 están con los datos reales: son las planillas de Google revisadas contra las facturas. Se eligen en Año, arriba. Donde un importe se corrigió, en el detalle se ve lo que decía la planilla vieja (✏️ antes $ …, o «no estaba») y el motivo.',
        'El Solar aparece en 2023, con sus gastos hasta el cierre del local. Como ya cerró, no se ofrece para cargar gastos nuevos en «A mano».',
        'Los gastos Z (personales, pasados por la empresa) no van en la planilla: quedan solo en Compras, para la parte contable.',
        'Desde 2026 el módulo sigue en modo 🧪 prueba (franja amarilla): solo se ven las facturas de test; los sueldos y las cargas sociales no se mezclan.',
      ],
    },
    {
      icon: '☑', titulo: 'Cerrar el mes',
      desc: 'Es el H1 de la planilla vieja: hasta que una unidad no se cierra, el resumen anual no la cuenta.',
      pasos: [
        'Botón "Cerrar mes" al lado de cada unidad. Se cierra unidad por unidad, cuando está controlada.',
        'Reabrir: quien tenga la función «Reabrir un mes cerrado» (Hub → Permisos); hoy, administración.',
        'Un renglón en gris es una factura todavía no aprobada en Compras: aparece para que se vea, pero conviene cerrar recién cuando no quede ninguno.',
      ],
    },
    {
      icon: '✍️', titulo: 'A mano',
      desc: 'Renglones que no vienen de ningún módulo.',
      pasos: [
        'First Data y AMEX (Resu, por local), Banco Pesos y Tarjeta Business (Resu, Administración), Limpieza en negro (GNC, Unicenter), Edenor Admin al 50 % (GNC).',
        'Neto para FC A, bruto para FC B — la misma regla de siempre.',
        'Abajo, la lista muestra lo cargado en el año elegido en el formulario. Se borra desde la lista o desde la planilla (🗑).',
        'Clodi te lo puede dejar preparado: decile, por ejemplo, «cargá First Data de Alcorta de noviembre, resumen, $ 250.000». Ella completa el formulario y te avisa si ese mes ya hay uno igual; se guarda recién cuando tocás Enviar en su tarjeta (o Guardar).',
      ],
    },
    {
      icon: '🛍', titulo: 'Bolsas',
      desc: 'Lista de facturas de bolsas del año.',
      pasos: [
        'Se carga cada factura con su neto. El total del año se reparte mes a mes entre Alcorta y Unicenter según la venta de cada uno (acumulada al mes).',
        'Agregar una factura recalcula todos los meses del año, igual que la hoja Bolsas de antes. Cambiando el Año se ve la lista de ese año.',
      ],
    },
    {
      icon: '📊', titulo: 'Año',
      desc: 'La hoja "Gastos año actual": unidad × categoría × mes.',
      pasos: [
        'Solo suma los meses CERRADOS. Con "incluir meses sin cerrar" se ve todo, marcado en el título de cada celda.',
        'Tarda unos segundos: arma los 12 meses de nuevo cada vez.',
      ],
    },
  ];
}

function abrirManual() {
  if (document.getElementById('manual-overlay')) return;
  const items = _manualSecciones();
  const ov = document.createElement('div');
  ov.id = 'manual-overlay';
  ov.innerHTML = `
    <div class="m-box">
      <div class="m-head">
        <span style="font-size:22px;">📖</span>
        <div style="flex:1;">
          <div style="font-weight:700;font-size:16px;">Manual · Documentos</div>
          <div style="font-size:12px;opacity:.85;">Guía rápida de cada herramienta del módulo</div>
        </div>
        <button class="m-close" onclick="cerrarManual()">✕</button>
      </div>
      ${items.map((s, i) => `
        <div class="m-sec">
          <div class="m-tit">${s.icon} ${i + 1}. ${_mEsc(s.titulo)}</div>
          <div class="m-desc">${_mEsc(s.desc)}</div>
          <ul class="m-pasos">${s.pasos.map(p => `<li>${_mEsc(p)}</li>`).join('')}</ul>
        </div>`).join('')}
      <div class="m-foot">💡 Este manual se actualiza junto con el sistema. ¿Falta algo o no funciona? Avisale a JP.</div>
    </div>`;
  document.body.appendChild(ov);
  _manualLupa(ov);
  document.body.style.overflow = 'hidden';
}

function cerrarManual() {
  const ov = document.getElementById('manual-overlay');
  if (ov) ov.remove();
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarManual(); });

(function _manualInit() {
  const css = document.createElement('style');
  css.textContent = `
    #manual-overlay{position:fixed;inset:0;background:rgba(15,23,42,.55);z-index:9999;display:flex;align-items:flex-start;justify-content:center;padding:20px 12px;overflow-y:auto;-webkit-overflow-scrolling:touch;}
    #manual-overlay .m-box{background:#f8fafc;border-radius:14px;max-width:760px;width:100%;padding-bottom:6px;box-shadow:0 20px 60px rgba(0,0,0,.3);}
    #manual-overlay .m-head{position:sticky;top:0;background:#0f766e;color:#fff;padding:14px 18px;border-radius:14px 14px 0 0;display:flex;align-items:center;gap:10px;z-index:1;}
    #manual-overlay .m-close{background:rgba(255,255,255,.18);border:none;color:#fff;font-size:16px;border-radius:8px;padding:6px 11px;cursor:pointer;}
    #manual-overlay .m-sec{background:#fff;border:1px solid #e2e8f0;border-left:4px solid #0f766e;border-radius:10px;margin:14px 14px 0;padding:14px 18px;}
    #manual-overlay .m-tit{font-weight:700;font-size:15px;margin-bottom:4px;color:#115e59;}
    #manual-overlay .m-desc{font-size:13px;color:#475569;margin-bottom:8px;}
    #manual-overlay .m-pasos{margin:0 0 2px 18px;padding:0;font-size:13px;line-height:1.65;color:#334155;}
    #manual-overlay .m-pasos li{margin-bottom:4px;}
    #manual-overlay .m-foot{margin:16px 14px 12px;background:#fef3c7;border-left:4px solid #d97706;border-radius:8px;padding:11px 14px;font-size:12.5px;color:#92400e;}`;
  document.head.appendChild(css);

  const nav = document.querySelector('nav.tabs');
  if (nav) {
    const b = document.createElement('button');
    b.title = 'Manual';   // (11-nov, banner común) ícono + nombre al pasar el mouse; banner.js lo pasa a la derecha
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg><span class="lb">Manual</span>';
    b.onclick = () => abrirManual();
    nav.appendChild(b);
  }
})();

// ── 🔍 Lupa del manual (29-sep, pedido Contreras): busca por palabra, sin tildes ni mayúsculas.
//    Deja solo las secciones que la contienen, dentro de ellas los pasos que la contienen,
//    y resalta la palabra. Mismo bloque en todos los módulos (el de RRHH usa _mLupaFiltrar).
function _mLupaNorm(s){ return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
function _mLupaMarcar(el, q){
  const nodos = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) nodos.push(w.currentNode);
  nodos.forEach(n => {
    const t = n.nodeValue; let norm = '', mapa = [];
    for (let i = 0; i < t.length; i++){ const c = _mLupaNorm(t[i]); for (let k = 0; k < c.length; k++){ norm += c[k]; mapa.push(i); } }
    let desde = 0, pos, frag = null, ult = 0;
    while (q && (pos = norm.indexOf(q, desde)) >= 0){
      frag = frag || document.createDocumentFragment();
      const a = mapa[pos], b = mapa[pos + q.length - 1] + 1;
      if (a > ult) frag.appendChild(document.createTextNode(t.slice(ult, a)));
      const m = document.createElement('mark'); m.textContent = t.slice(a, b);
      m.style.cssText = 'background:#fde047;color:inherit;padding:0 1px;border-radius:3px'; frag.appendChild(m);
      ult = b; desde = pos + q.length;
    }
    if (frag){ if (ult < t.length) frag.appendChild(document.createTextNode(t.slice(ult))); n.parentNode.replaceChild(frag, n); }
  });
}
function _mLupaFiltrar(cont, selSec, texto, info){
  if (!cont) return;
  const q = _mLupaNorm(String(texto || '').trim());
  let vistas = 0;
  cont.querySelectorAll(selSec).forEach(sec => {
    if (sec.dataset.mOrig == null) sec.dataset.mOrig = sec.innerHTML; else sec.innerHTML = sec.dataset.mOrig;
    if (!q){ sec.style.display = ''; return; }
    const lis = [...sec.querySelectorAll('li')];
    const enLis = lis.filter(li => _mLupaNorm(li.textContent).includes(q));
    const hay = _mLupaNorm(sec.textContent).includes(q);
    sec.style.display = hay ? '' : 'none';
    if (!hay) return;
    vistas++;
    if (enLis.length) lis.forEach(li => { if (!enLis.includes(li)) li.style.display = 'none'; });
    _mLupaMarcar(sec, q);
  });
  if (info) info.textContent = !q ? '' : vistas ? `${vistas} ${vistas === 1 ? 'sección' : 'secciones'} con «${String(texto).trim()}»` : `No encontré «${String(texto).trim()}» en el manual.`;
  const primera = q && cont.querySelector('mark');
  if (primera) primera.scrollIntoView({block: 'center', behavior: 'smooth'});
}
function _manualLupa(ov){
  const head = ov && ov.querySelector('.m-head'); if (!head) return;
  head.style.flexWrap = 'wrap';
  const box = document.createElement('div');
  box.style.cssText = 'flex-basis:100%;display:flex;gap:8px;align-items:center;margin-top:8px';
  box.innerHTML = '<input type="search" placeholder="🔍 Buscar en el manual (por ej.: equivalencias, remito, echeq)…" '
    + 'style="flex:1;min-width:0;padding:8px 11px;border-radius:9px;border:none;font-size:14px;color:#0f172a;font-family:inherit">'
    + '<span class="m-lupa-info" style="font-size:12px;opacity:.9;white-space:nowrap"></span>';
  head.appendChild(box);
  const inp = box.querySelector('input'), info = box.querySelector('.m-lupa-info');
  let t = null;
  inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => _mLupaFiltrar(ov, '.m-sec', inp.value, info), 250); });
  inp.addEventListener('keydown', e => { if (e.key === 'Escape' && inp.value){ e.stopPropagation(); inp.value = ''; _mLupaFiltrar(ov, '.m-sec', '', info); } });
  setTimeout(() => inp.focus(), 50);
}
