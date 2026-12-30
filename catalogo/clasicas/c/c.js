const ICONS = {
  llegada: '<path d="M10 40V20l14-12 14 12v20"/><path d="M19 40V28h10v12"/><path d="M6 40h36"/><path d="M24 4v4"/>',
  corona: '<path d="M9 34l-3-18 10 8 8-14 8 14 10-8-3 18z"/><path d="M9 39h30"/><circle cx="24" cy="10" r="1.6"/>',
  vela: '<path d="M18 40V20h12v20"/><path d="M24 20v-5"/><path d="M24 15c-3-3-2-6 0-9 2 3 3 6 0 9z"/><path d="M12 40h24"/><path d="M18 27h12"/>',
  antifaz: '<path d="M5 20c7-5 14-4 19 2 5-6 12-7 19-2-1 9-6 14-12 13-4-1-5-5-7-5s-3 4-7 5C11 34 6 29 5 20z"/><ellipse cx="15.5" cy="24" rx="3.5" ry="2.4"/><ellipse cx="32.5" cy="24" rx="3.5" ry="2.4"/><path d="M43 18l3-6M41 15l2-7"/>',
  pastel: '<path d="M9 40V27h30v13"/><path d="M13 27v-9h22v9"/><path d="M9 32c4 3 8 3 10 0 2 3 8 3 10 0 2 3 6 3 10 0"/><path d="M24 18v-5"/><path d="M24 13c-2-2-1-4 0-6 1 2 2 4 0 6z"/><path d="M6 40h36"/>',
  bola: '<path d="M24 3v8"/><circle cx="24" cy="26" r="15"/><path d="M9 26h30M24 11v30M13 16c7 4 15 4 22 0M13 36c7-4 15-4 22 0"/><path d="M41 8l1.5 3 3 1.5-3 1.5L41 17l-1.5-3-3-1.5 3-1.5z"/>',
  escoba: '<path d="M34 5L22 27"/><path d="M15 25l12 6-4 12c-6-1-11-4-14-8z"/><path d="M14 38l3-5M19 41l2-6"/>',

  anillos: '<circle cx="19" cy="29" r="9"/><circle cx="29" cy="29" r="9"/><path d="M15 16l2-3h4l2 3-4 4z"/>',
  copas: '<path d="M11 9h9l-1 9a3.6 3.6 0 01-7 0z"/><path d="M15.5 22v11M12 33h7"/><path d="M28 9h9l-1 9a3.6 3.6 0 01-7 0z"/><path d="M32.5 22v11M29 33h7"/><path d="M24 4v3M20.5 5.5l1.5 1.5M27.5 5.5L26 7"/>',
  cena: '<circle cx="24" cy="26" r="10"/><circle cx="24" cy="26" r="6"/><path d="M8 13v5a2 2 0 004 0v-5M10 18v20"/><path d="M39 13c-2.5 3-2.5 8 0 10v15"/>',
  vals: '<circle cx="19" cy="10" r="3"/><circle cx="30" cy="11" r="3"/><path d="M19 13v12l-3 13M19 25l3 13M19 17l5.5 3 5.5-3"/><path d="M30 14v5l-7 19h14l-7-19"/>',
  fiesta: '<path d="M21 34V13l15-3v20"/><circle cx="17" cy="34" r="4"/><circle cx="32" cy="30" r="4"/><path d="M21 18l15-3"/><path d="M10 9v5M7.5 11.5h5M40 36v4M38 38h4"/>'
};
const VESTIDO = '<svg viewBox="0 0 80 160" aria-hidden="true"><path pathLength="1" d="M33 12c2 6 3 11 3 16h8c0-5 1-10 3-16"/><path pathLength="1" d="M36 28c-1 7-2 13-2 18h12c0-5-1-11-2-18"/><path pathLength="1" d="M34 46c-6 32-14 70-22 104h56c-8-34-16-72-22-104"/><path pathLength="1" d="M40 50v96M37 58l-8 88M43 58l8 88"/></svg>';
const TRAJE = '<svg viewBox="0 0 80 160" aria-hidden="true"><path pathLength="1" d="M18 30l14-8h16l14 8"/><path pathLength="1" d="M18 30l-2 70h48l-2-70"/><path pathLength="1" d="M32 22l8 30 8-30"/><path pathLength="1" d="M36 25l4 2 4-2v4l-4-2-4 2z"/><path pathLength="1" d="M18 30l-6 60M62 30l6 60"/><path pathLength="1" d="M24 100l2 50h12l2-40 2 40h12l2-50"/><path pathLength="1" d="M40 60v1M40 72v1"/></svg>';
/* ================= Invigala · clásicas 2027 =================
   Cada diseño define window.D. ?a=Nombre&b=Nombre&f=2027-05-08 abre la muestra con los datos de la clienta (y su lacre). */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches, D = window.D, U = new URLSearchParams(location.search), root = document.documentElement;
const limpia = s => (s || '').replace(/[<>]/g, '').trim().slice(0, 22);
if (limpia(U.get('a'))) { D.nombres = [limpia(U.get('a')), limpia(U.get('b'))].filter(Boolean); D.propio = 1; }
if (/^\d{4}-\d\d-\d\d$/.test(U.get('f') || '') && !isNaN(Date.parse(U.get('f')))) D.fecha = U.get('f') + D.fecha.slice(10);
const XV = D.tipo === 'xv', N = D.nombres, F = new Date(D.fecha), [aa, mm, dd] = D.fecha.slice(0, 10).split('-').map(Number);
const MES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'], DIA = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'], may = s => s[0].toUpperCase() + s.slice(1);
const dia = DIA[new Date(aa, mm - 1, dd).getDay()], larga = `${may(dia)} ${dd} de ${MES[mm - 1]} de ${aa}`;
const antes = n => { const x = new Date(aa, mm - 1, dd - n); return `${x.getDate()} de ${MES[x.getMonth()]}`; };
const ini = N.map(n => n[0].toUpperCase()).join('&'), juntos = N.join(XV ? ' ' : ' y ');
['interior','tapiz','solapa','forro','foil'].forEach(k => root.style.setProperty('--u-' + k, `url("${new URL('media/' + k + '.webp', location.href.split('?')[0].split('#')[0])}")`));
for (const k in D.v) root.style.setProperty('--' + k, D.v[k]);
root.style.setProperty('--ac0', D.v.ac); root.style.setProperty('--bt0', D.v.bt); const osc = parseInt(D.v.tz.slice(1, 3), 16) * .3 + parseInt(D.v.tz.slice(3, 5), 16) * .59 + parseInt(D.v.tz.slice(5, 7), 16) * .11 < 140; if (osc) document.body.classList.add('to');
const CZ = {corazon: "M50 90C20 68 0 50 0 27C0 11 12 0 27 0C37 0 45 5 50 14C55 5 63 0 73 0C88 0 100 11 100 27C100 50 80 68 50 90Z", flor: "M50 46C38 30 34 0 50 0S62 30 50 46C62 28 88 12 97 26S70 48 50 46C70 46 100 62 90 78S60 66 50 46C58 66 62 92 46 92S42 66 50 46C38 64 12 82 4 68S30 46 50 46C30 48 2 34 10 18S42 30 50 46Z", mariposa: "M50 30C44 8 20-4 6 3C-6 12 4 40 22 46C8 52 10 82 26 88C40 92 48 70 50 54C52 70 60 92 74 88C90 82 92 52 78 46C96 40 106 12 94 3C80-4 56 8 50 30Z", estrella: "M50 0L61 31L96 26L70 48L92 76L59 68L50 92L41 68L8 76L30 48L4 26L39 31Z"};
const cz = CZ[D.figura] || CZ.corazon; root.style.setProperty('--cz', `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 92' preserveAspectRatio='none'><path d='${cz}'/></svg>`)}")`);
document.title = (XV ? 'XV de ' : 'Boda de ') + juntos; if (D.v.hg) $('meta[name=theme-color]')?.setAttribute('content', D.v.hg);

/* ---------- piezas ---------- */
const letras = t => t.split(' ').map((p, i) => `<b>${[...p].map(c => `<s style="--i:${letras.n++}">${esc(c)}</s>`).join('')}</b>`).join(' ');
const nombre = () => { letras.n = 0; return letras(N[0]) + (N[1] ? `<span class="y"><s style="--i:${letras.n++}">${D.y || '&amp;'}</s></span>` + letras(N[1]) : ''); };
const palabras = t => t.split(' ').map((p, i) => `<span style="--i:${i}">${esc(p)}</span>`).join(' ');
const FIL = `<svg class="fil" viewBox="0 0 150 26" aria-hidden="true"><path pathLength="1" d="M62 13H4"/><path pathLength="1" d="M88 13H146"/>${{hojas: [[75,13,0],[68,13,-62],[82,13,62],[60,13,-78],[90,13,78]].map((p, i) => `<ellipse class="h" style="--i:${i}" cx="${p[0]}" cy="${p[1]}" rx="2.9" ry="7.5" transform="rotate(${p[2]} ${p[0]} ${p[1]})"/>`).join(''), deco: `<path class="h" style="--i:0" d="M75 2L86 13L75 24L64 13Z"/>`, estrella: `<path class="h" style="--i:0" d="M75 1L78 10L87 13L78 16L75 25L72 16L63 13L72 10Z"/>`, mariposa: `<g transform="translate(62 1) scale(.26)"><path class="h" style="--i:0" d="${CZ.mariposa}"/></g>`, corazon: `<g transform="translate(66 5) scale(.18)"><path class="h" style="--i:0" d="${CZ.corazon}"/></g>`}[D.filete || 'hojas']}</svg>`;
const T = (a, b) => `<div data-r><h2>${esc(a)}${b ? `<em>${esc(b)}</em>` : ''}</h2>${FIL}</div>`;
const pin = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0113 0C18.5 14.8 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.3"/></svg>', cali = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="5.5" width="16" height="14.5" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/></svg>';
const im = (s, a = '', l = 1) => `<img src="${s}" alt="${esc(a)}" ${l ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async">`;
const mapa = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
const utc = d => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
const cuenta = `<div class="cta" data-r id="cta">${['días','horas','min','seg'].map(x => `<div><b>00</b><span>${x}</span></div>`).join('')}</div>`;
const agenda = `<div class="cen" data-r><a class="b" target="_blank" rel="noopener" href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent((XV ? 'XV de ' : 'Boda de ') + juntos)}&dates=${utc(F)}/${utc(new Date(+F + 6 * 36e5))}&location=${encodeURIComponent(D.fiesta.lugar)}">${cali}Agendar la fecha</a></div>`;
const S = {
  portada: c => `<section class="pt ${D.hero === 'marco' ? 'mar' : ''}" id="portada"><div class="ft">${im(D.foto, '', 0)}</div>${D.hero === 'marco' ? '' : '<div class="deg"></div>'}<div class="tx"><p class="k">${XV ? 'Mis XV años' : 'Nos casamos'}</p><h1 class="nm" aria-label="${esc(juntos)}">${nombre()}</h1><p class="f">${larga}</p><svg class="bj" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></div></section>`,
  carta: c => `<section class="${c}" style="padding-top:84px"><div class="carta" data-r="zoom"><div class="ls"><canvas data-sello></canvas></div><p class="q">${palabras(D.frase)}</p><div class="pad ${D.padres.length < 2 ? 'u' : ''}">${D.padres.map(p => `<div><h3>${esc(p[0])}</h3>${p.slice(1).map(n => `<p>${esc(n)}</p>`).join('')}</div>`).join('')}</div></div></section>`,
  numero: c => `<section class="${c}">${T('Guarda', 'la fecha')}<div data-r="zoom"><div class="num">${dd}</div><p class="mes">${may(MES[mm - 1])}</p></div><p class="ds" data-r>${may(dia)}, ${D.fiesta.hora} · ${aa}</p>${cuenta}${agenda}</section>`,
  calendario: c => { const p = (new Date(aa, mm - 1, 1).getDay() + 6) % 7, u = new Date(aa, mm, 0).getDate(); return `<section class="${c}">${T('Reserva', 'este día')}<div class="cal" data-r="zoom"><h3>${may(MES[mm - 1])} ${aa}</h3>${['L','M','X','J','V','S','D'].map(x => `<small>${x}</small>`).join('')}${'<span></span>'.repeat(p)}${Array.from({length: u}, (_, i) => `<i style="--i:${i}" class="${i + 1 === dd ? 'x' : ''}">${i + 1}</i>`).join('')}</div>${cuenta}${agenda}</section>`; },
  rasca: c => `<section class="${c}">${T('Descubre', 'la fecha')}<p class="ayu" data-r id="ayu">Rasca con tu dedo</p><div class="ras" data-r="zoom" id="ras"><div class="dn"><b>${dd}</b><span>${may(MES[mm - 1])}</span><small>${aa}</small></div><canvas tabindex="0" role="button" aria-label="Rasca para descubrir la fecha"></canvas></div>${cuenta}${agenda}</section>`,
  polaroids: c => `<section class="${c}">${T(XV ? 'Un poquito' : 'Un poquito', XV ? 'de mí' : 'de nosotros')}<div class="pol" id="pol" data-r>${D.fotos.map((f, i) => `<figure>${im(f[0])}<figcaption>${esc(f[1])}</figcaption></figure>`).join('')}</div></section>`,
  cinta: c => `<section class="${c}">${T(XV ? 'Mis momentos' : 'Nuestros momentos')}<div class="cin" data-r><div>${[...D.fotos, ...D.fotos].map(f => im(f[0])).join('')}</div></div></section>`,
  coverflow: c => `<section class="${c}" style="padding-bottom:30px">${T(XV ? 'Mi' : 'Nuestra', 'historia')}<div class="cof" id="cof" data-r>${D.fotos.map(f => im(f[0])).join('')}</div></section>`,
  mosaico: c => `<section class="${c}">${T(XV ? 'Mi' : 'Nuestra', 'historia')}<div class="mos">${D.fotos.slice(0, 3).map(f => `<div class="m"><div data-r="">${im(f[0])}</div></div>`).join('')}</div></section>`,
  lugar: c => `<section class="${c}">${T(XV ? 'La fiesta' : 'La celebración')}<div class="lug">${im(D.salon, 'El lugar')}${[D.ceremonia, D.fiesta].filter(Boolean).map((e, i) => `<div class="tar" data-r="${i % 2 ? 'der' : 'izq'}"><h3>${esc(e.t)}</h3><p>${esc(e.lugar)}</p><small>${esc(e.hora)} · ${esc(e.ciudad)}</small><a class="b ${i ? '' : ''}" target="_blank" rel="noopener" href="${mapa(e.ciudad)}">${pin}Cómo llegar</a></div>`).join('')}</div></section>`,
  itinerario: c => `<section class="${c}">${T('Así será', XV ? 'mi noche' : 'nuestro día')}<ol class="iti" data-l>${D.itinerario.map((e, i) => `<li data-r="${i % 2 ? 'der' : 'izq'}" style="--d:${(i * .12).toFixed(2)}s"><span class="ic"><svg viewBox="0 0 48 48" aria-hidden="true">${ICONS[e[2]]}</svg></span><div><b>${esc(e[1])}</b><span>${esc(e[0])}</span></div></li>`).join('')}</ol></section>`,
  vestir: c => `<section class="${c}">${T('Cómo', 'vestirte')}<div class="ves" data-l>${VESTIDO}${TRAJE}</div><p class="eti" data-r>${esc(D.vestir[0])}</p><p class="not" data-r>${esc(D.vestir[1])}</p><div class="col">${D.tonos.map((x, i) => `<div data-r="zoom" style="--d:${i * .1}s"><i style="background:${x[1]}"></i>${esc(x[0])}</div>`).join('')}</div></section>`,
  regalos: c => `<section class="${c}">${T('Lluvia', 'de sobres')}<div class="sob" data-l><div class="a"></div><div class="p">${XV ? 'Con cariño' : 'Con amor'}</div><div class="c"></div><div class="t"></div><canvas data-sello></canvas></div><p class="not" data-r>${esc(D.regalo)}</p></section>`,
  confirmar: c => `<section class="${c}" id="rsvp">${T('¿Nos', 'acompañas?').replace('¿Nos', XV ? '¿Me' : '¿Nos')}<form id="form" data-r novalidate><label>Tu nombre<input type="text" id="nom" autocomplete="name" maxlength="60" placeholder="Nombre y apellido"></label><div class="sino"><button type="button" class="x" data-si="1">Sí, ahí estaré</button><button type="button" data-si="0">No podré ir</button></div><div class="can" id="can"><span>¿Cuántos vienen?</span><div><button type="button" data-m="-1" aria-label="Uno menos">−</button><b id="cu">1</b><button type="button" data-m="1" aria-label="Uno más">+</button></div></div><button class="b" type="submit">Confirmar por WhatsApp</button><p class="not" id="err" role="status">Avísanos antes del ${antes(21)}.</p></form></section>`.replace('Avísanos', XV ? 'Avísame' : 'Avísanos'),
  cierre: c => `<section class="fin">${im(D.final || D.foto)}<div class="deg"></div><div class="tx" data-r><p>${esc(D.cierre)}</p><p class="f" style="font-size:min(13vw,${Math.round(150 / Math.max(9, N.join(' & ').length))}vw,60px)">${N.map(esc).join(' &amp; ')}</p><small>Hecho con cariño por Invigala</small></div></section>`
};

/* ---------- montaje ---------- */
const E = document.createElement('div');
E.innerHTML = `<div id="ap" role="button" tabindex="0" aria-label="Abrir la invitación">${Array.from({length: 9}, (_, i) => `<i class="bk" style="left:${(i * 37 + 8) % 100}%;top:${(i * 23 + 4) % 62}%;width:${70 + (i * 41) % 130}px;aspect-ratio:1;margin:-60px"></i>`).join('')}
<div id="esc"><div class="fondo"></div><div class="luz"></div><div class="rayos"></div><div class="tarj"><span class="k">${XV ? 'Mis XV años' : 'Nos casamos'}</span><span class="n">${esc(N[0])}${N[1] ? `<i>${D.y || '&amp;'}</i>${esc(N[1])}` : ''}</span><span class="d">${larga}</span><i class="bri"></i></div>
<img class="bols" src="media/bolsillo.webp" alt=""><img class="som" src="../c/sombra.webp" alt=""><div class="sol"><div class="gira"><div class="cara"><img src="media/solapa.webp" alt=""><div class="foil"><i></i></div><div class="osc"></div><div class="lac"><canvas data-sello="420"></canvas><div class="bri"><i></i></div></div></div><div class="rev"><img src="media/forro.webp" alt=""><div class="osc"></div></div></div></div></div>
<p class="pista">Toca el lacre</p></div><div id="vel"></div><canvas id="fx" aria-hidden="true"></canvas><main id="inv">${D.orden.map(o => S[o[0]](o[1] || '')).join('')}</main><button id="mus" class="no" aria-label="Música" hidden><i></i><i></i><i></i></button>`;
document.body.prepend(...E.childNodes); scrollTo(0, 0); if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
const largo = Math.max(...N.map(n => n.length)); if (largo > 9) { const k = 9 / largo; root.style.setProperty('--hn', `min(${(17 * k * (D.ek || 1)).toFixed(1)}vw,${Math.round(76 * k)}px)`); root.style.setProperty('--tn', `min(${(11.5 * k).toFixed(1)}vw,${Math.round(50 * k)}px)`); }

/* lacres: uno grande y se copia a los pequeños */
const fl = D.lacre.f; document.fonts.load(`600 40px "${fl}"`, ini).catch(() => {}).then(() => { const g = $('.lac canvas'); sello(g, {...D.lacre, t: ini, n: 420}); $$('canvas[data-sello]').forEach(c => { if (c === g) return; c.width = c.height = 200; c.getContext('2d').drawImage(g, 0, 0, 200, 200); }); });

/* encuadre: el sobre cubre toda la pantalla; al abrir, la cámara se aleja y la solapa cabe entera */
const ap = $('#ap'), es = $('#esc'); let W, H, A, z0, z1, y1;
function mide() { W = ap.clientWidth; H = ap.clientHeight; A = Math.max(W > 520 ? 0 : W, W > 520 ? Math.min(460, H * .56) : H / 2.1667); const h = A * 2.1667; es.style.width = A + 'px'; es.style.height = h + 'px'; es.style.marginLeft = -A / 2 + 'px'; z0 = 1; z1 = Math.min(.80, (W * .86) / A, (H * .40) / (h * .464) * 1.02); y1 = Math.min(H * .47, h * .464 * z1 + H * .035); const lac = $('.lac'); $('.pista').style.bottom = ''; if (st === 'quieto') es.style.transform = W > 520 ? `translateY(${Math.max(0, (H - h) / 2)}px)` : 'none'; }

/* ---------- partículas ---------- */
const cv = $('#fx'), cx = cv.getContext('2d'), DPR = Math.min(devicePixelRatio || 1, 1.5); let P = [], viva = 0, ant = 0; const rnd = (a, b) => a + Math.random() * (b - a);
const tam = () => { cv.width = innerWidth * DPR; cv.height = innerHeight * DPR; }; tam();
const TIN = D.particulas.c, TF = D.particulas.f;
// chispa pintada una vez
const CH = document.createElement('canvas'); CH.width = CH.height = 48; { const x = CH.getContext('2d'), g = x.createRadialGradient(24, 24, 0, 24, 24, 24); g.addColorStop(0, '#fff'); g.addColorStop(.18, D.particulas.b || '#ffe9b0'); g.addColorStop(.5, (D.particulas.b || '#ffe9b0') + '40'); g.addColorStop(1, (D.particulas.b || '#ffe9b0') + '00'); x.fillStyle = g; x.fillRect(0, 0, 48, 48); }
const FO = {petalo: [new Path2D('M0-9C6-8 8-1 5 5C3 9-3 9-5 5C-8-1-6-8 0-9Z')], hoja: [new Path2D('M0-11C5-6 5 5 0 11C-5 5-5-6 0-11Z')], corazon: [new Path2D('M0 8C-6 3-10-1-10-5C-10-9-4-11 0-6C4-11 10-9 10-5C10-1 6 3 0 8Z')], mariposa: [new Path2D('M0-2C-2-9-11-12-12-7C-13-2-7 1-4 1C-9 3-8 9-4 9C-1 9 0 5 0 2C0 5 1 9 4 9C8 9 9 3 4 1C7 1 13-2 12-7C11-12 2-9 0-2Z')], papel: [new Path2D('M-6-4H6V4H-6Z')], estrella: [new Path2D('M0-10L2-2L10 0L2 2L0 10L-2 2L-10 0L-2-2Z')]};
const chispa = (x, y, v = 1) => { if (P.length < 150) P.push({k: 0, x, y, vx: rnd(-70, 70) * v, vy: rnd(-150, -10) * v, g: 60, t: 0, d: rnd(.6, 1.5), r: rnd(5, 13)}); };
const pieza = (x, y, v = 1, cae) => { if (P.length < 150) P.push({k: 1, x, y, vx: cae ? rnd(-14, 14) : rnd(-210, 210) * v, vy: cae ? rnd(28, 60) : rnd(-430, -120) * v, g: cae ? 0 : 230, t: 0, d: cae ? 20 : rnd(2.6, 4.4), r: rnd(.75, 1.5), a: rnd(0, 6), va: rnd(-2, 2), f: rnd(0, 6), vf: TF === 'mariposa' ? rnd(9, 14) : rnd(1.5, 3.6), c: TIN[Math.random() * TIN.length | 0]}); };
function pinta(t) { const dt = Math.min(.05, (t - ant) / 1000 || .016); ant = t; cx.setTransform(DPR, 0, 0, DPR, 0, 0); cx.clearRect(0, 0, innerWidth, innerHeight);
  P = P.filter(p => p.t < p.d && p.y < innerHeight + 30);
  for (const p of P) { p.t += dt; p.vy += p.g * dt; if (p.k) { p.vx *= 1 - .9 * dt; if (p.vy > 95) p.vy = 95; } p.x += (p.vx + (p.k ? Math.sin(p.t * 1.7 + p.f) * 22 : 0)) * dt; p.y += p.vy * dt; const q = p.t / p.d, al = Math.min(1, p.t * 5) * (q > .7 ? (1 - q) / .3 : 1);
    if (!p.k) { cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = al * (.6 + .4 * Math.sin(p.t * 16 + p.r)); cx.drawImage(CH, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2); cx.globalCompositeOperation = 'source-over'; }
    else { p.a += p.va * dt; p.f += p.vf * dt; const s = Math.cos(p.f); cx.save(); cx.translate(p.x, p.y); cx.rotate(TF === 'mariposa' ? Math.sin(p.a) * .5 : p.a); cx.scale(p.r * (Math.abs(s) * .85 + .15), p.r); cx.globalAlpha = al * .95; cx.fillStyle = p.c; cx.fill(FO[TF][0]); if (s < 0) { cx.globalAlpha = al * .2; cx.fillStyle = '#000'; cx.fill(FO[TF][0]); } cx.restore(); } }
  cx.globalAlpha = 1; if (P.length || viva) requestAnimationFrame(pinta); else { andando = 0; cx.clearRect(0, 0, innerWidth, innerHeight); } }
let andando = 0; const anda = () => { if (!andando && !RM) { andando = 1; ant = performance.now(); requestAnimationFrame(pinta); } };

/* ---------- sonido ---------- */
let AC; const mu = new Audio(); mu.loop = true; mu.preload = 'none'; mu.src = D.musica; const mb = $('#mus');
function papelS(t, d, f, v) { const n = AC.createBufferSource(), b = AC.createBuffer(1, AC.sampleRate * d, AC.sampleRate), c = b.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = (Math.random() * 2 - 1) * Math.pow(Math.sin(Math.PI * i / c.length), 1.5) * (Math.random() > .55 ? 1 : .25); n.buffer = b; const q = AC.createBiquadFilter(), g = AC.createGain(); q.type = 'bandpass'; q.frequency.value = f; q.Q.value = .7; g.gain.value = v; n.connect(q).connect(g).connect(AC.destination); n.start(AC.currentTime + t); }
function campana(t, fs, v) { fs.forEach((f, i) => { const o = AC.createOscillator(), g = AC.createGain(), a = AC.currentTime + t + i * .085; o.frequency.value = f; g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(v, a + .012); g.gain.exponentialRampToValueAtTime(.0001, a + 2.2); o.connect(g).connect(AC.destination); o.start(a); o.stop(a + 2.3); }); }
function musica() { mb.hidden = false; mu.volume = .0; mu.play().then(() => { mb.classList.remove('no'); let v = 0; const i = setInterval(() => { v += .03; try { mu.volume = Math.min(.6, v); } catch (e) {} if (v >= .6) clearInterval(i); }, 100); }).catch(() => {}); }
mb.onclick = () => { if (mu.paused) { mu.volume = .6; mu.play().catch(() => {}); mb.classList.remove('no'); } else { mu.pause(); mb.classList.add('no'); } };

/* ---------- la apertura ---------- */
let st = 'quieto'; mide(); addEventListener('resize', () => { tam(); mide(); });
const an = (e, k, d, dl = 0, ea = 'cubic-bezier(.45,.05,.25,1)') => (typeof e === 'string' ? $(e) : e).animate(k, {duration: d, delay: dl, easing: ea, fill: 'both'}), luego = (t, f) => setTimeout(f, t);
const donde = (s, a = .5, b = .5) => { const r = $(s).getBoundingClientRect(); return [r.left + r.width * a, r.top + r.height * b]; };
function abre() {
  if (st !== 'quieto') return; st = 'va'; ap.classList.add('va'); musica();
  try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {}
  if (RM) return fin();
  if (AC) { campana(0, [1318, 1760, 2093], .035); papelS(1.35, .9, 2600, .32); papelS(1.75, .7, 1500, .2); papelS(2.55, .8, 3400, .16); campana(2.5, [1047, 1318, 1568, 2093, 2637], .045); }
  anda();
  // 1 · el lacre cede bajo el dedo y la luz corre por el foil
  an('.lac', [{transform: 'scale(1)'}, {transform: 'scale(.93)', offset: .35}, {transform: 'scale(1.03)', offset: .75}, {transform: 'scale(1)'}], 620);
  an('.foil i', [{transform: 'translateY(130%)', opacity: 0}, {opacity: 1, offset: .12}, {opacity: 1, offset: .85}, {transform: 'translateY(-70%)', opacity: 0}], 1350, 120, 'cubic-bezier(.4,0,.5,1)');
  const pas = 14; for (let i = 0; i < pas; i++) luego(180 + i * 75, () => { const k = 1 - i / pas; for (const g of [-1, 1]) { const [x, y] = donde('#esc', .5 + g * (.03 + (1 - k) * .43), .03 + k * .42); chispa(x + rnd(-14, 14), y + rnd(-14, 14), .5); } });
  // 2 · la cámara se aleja
  const y0 = W > 520 ? Math.max(0, (H - A * 2.1667) / 2) : 0;
  an(es, [{transform: `translateY(${y0}px) scale(1)`}, {transform: `translateY(${y1}px) scale(${z1})`}], 1500, 850, 'cubic-bezier(.55,.02,.2,1)');
  $$('.bk').forEach((b, i) => an(b, [{opacity: 0, transform: 'scale(.4)'}, {opacity: .5, transform: `translateY(${-20 - i * 6}px) scale(1.1)`}], 2600, 800 + i * 70, 'ease-out'));
  // 3 · la solapa se despega con el lacre pegado, resiste un instante y gira completa
  const DU = 2050, T0 = 1250; an('.gira', [{transform: 'rotateX(0deg)', easing: 'cubic-bezier(.3,0,.5,1)'}, {transform: 'rotateX(9deg)', offset: .2, easing: 'cubic-bezier(.5,0,.6,.7)'}, {transform: 'rotateX(90deg)', offset: .56, easing: 'cubic-bezier(.3,.5,.3,1)'}, {transform: 'rotateX(184deg)', offset: .86, easing: 'ease-in-out'}, {transform: 'rotateX(179deg)'}], DU, T0, 'linear');
  an('.cara', [{opacity: 1}, {opacity: 1, offset: .56}, {opacity: 0, offset: .56}, {opacity: 0}], DU, T0, 'linear'); an('.rev', [{opacity: 0}, {opacity: 0, offset: .56}, {opacity: 1, offset: .56}, {opacity: 1}], DU, T0, 'linear');
  an('.cara .osc', [{opacity: 0}, {opacity: .10, offset: .3}, {opacity: .62}], DU * .56, T0, 'ease-in'); an('.rev .osc', [{opacity: .55}, {opacity: 0}], DU * .34, T0 + DU * .54, 'ease-out');
  an('.som', [{transform: 'scaleY(1)', opacity: 1}, {transform: 'scaleY(1.07)', opacity: .9, offset: .3}, {transform: 'scaleY(.2)', opacity: 0}], DU * .56, T0, 'ease-in');
  luego(T0 + DU * .6, () => { $('.cara').style.visibility = 'hidden'; }); luego(T0 + DU * .57, () => { $('.sol').style.zIndex = -1; $('.fondo').style.zIndex = -2; $('.tarj').style.zIndex = 1; $('.bols').style.zIndex = 2; $('.luz').style.zIndex = 0; });
  // 4 · sale la luz y sube la tarjeta
  an('.luz', [{opacity: 0, transform: 'scale(.5)'}, {opacity: 1, transform: 'scale(1)', offset: .5}, {opacity: .75, transform: 'scale(1.1)'}], 2400, 1900, 'ease-out'); an('.rayos', [{opacity: 0, transform: 'rotate(-14deg) scale(.6)'}, {opacity: .8, offset: .45}, {opacity: .35, transform: 'rotate(16deg) scale(1.1)'}], 3200, 1950, 'ease-out');
  an('.tarj', [{transform: 'translateY(0)'}, {transform: 'translateY(-91%)'}], 1550, 2520, 'cubic-bezier(.22,1.12,.32,1)'); an('.tarj .bri', [{transform: 'translateX(0) skewX(-14deg)', opacity: 0}, {opacity: 1, offset: .2}, {transform: 'translateX(560%) skewX(-14deg)', opacity: 0}], 1300, 3500, 'ease-in-out');
  luego(2300, () => { for (let i = 0; i < 24; i++) { const [x, y] = donde('.fondo', rnd(.15, .85), .02); chispa(x, y, 1.5); } });
  luego(2650, () => { for (let i = 0; i < 34; i++) { const [x, y] = donde('.fondo', rnd(.2, .8), .04); pieza(x, y, 1); } });
  // 5 · la cámara entra en la tarjeta y aparece la portada
  luego(4350, () => { const h = A * 2.1667, c = -.91 * .41 * h + (.032 + .205) * h, z = 2.5; an(es, [{transform: `translateY(${y1}px) scale(${z1})`}, {transform: `translateY(${H * .42 - c * z}px) scale(${z})`}], 1150, 0, 'cubic-bezier(.6,0,.75,.45)'); an('#vel', [{opacity: 0}, {opacity: 0, offset: .45}, {opacity: 1}], 1050, 0, 'ease-in'); if (AC) papelS(.35, .9, 900, .14); });
  luego(5420, fin);
}
function fin() { if (st === 'fin') return; st = 'fin'; scrollTo(0, 0); ap.remove(); document.body.classList.remove('cerrado'); $('#inv').classList.add('listo'); an('#vel', [{opacity: 1}, {opacity: 0}], 1300, 60, 'ease-out');
  for (let i = 0; i < 14; i++) pieza(rnd(0, innerWidth), rnd(-60, innerHeight * .3), 1, 1); anda(); viva = 1; const tk = setInterval(() => { if (!document.hidden && P.length < 6) pieza(rnd(0, innerWidth), -14, 1, 1); }, 2100); vigila(); }
ap.addEventListener('click', abre); ap.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abre(); } });

/* ---------- al bajar ---------- */
function vigila() {
  const io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), {threshold: .12}); $$('[data-r],[data-l]').forEach(e => io.observe(e));
  const fi = $('.fin>img'), h0 = $('.pt:not(.mar) .ft'); let q = 0; const m = () => { q = 0; const y = scrollY, V = innerHeight; if (h0 && y < V) h0.style.transform = `translateY(${y * .3}px)`; if (fi) { const r = fi.parentNode.getBoundingClientRect(); if (r.top < V) fi.style.transform = `translateY(${Math.max(-5, Math.min(5, r.top / V * 5))}%)`; } }; if (!RM) addEventListener('scroll', () => { if (!q) { q = 1; requestAnimationFrame(m); } }, {passive: true});
}
// cuenta regresiva
const cu = $$('#cta b'); let va = []; const tic = () => { let s = Math.max(0, (F - Date.now()) / 1000 | 0); [s / 86400 | 0, (s % 86400) / 3600 | 0, (s % 3600) / 60 | 0, s % 60].forEach((v, i) => { v = String(v).padStart(2, '0'); if (va[i] !== v && cu[i]) { cu[i].innerHTML = `<u class="${va[i] ? 'c' : ''}">${v}</u>`; va[i] = v; } }); }; tic(); setInterval(tic, 1000);
// polaroids: se pasan con un toque o arrastrando
const po = $('#pol'); if (po) { let f = $$('figure', po); const pon = () => f.forEach((e, i) => { e.style.zIndex = 20 - i; e.style.transform = `translate(${[0, 13, -15, 8][i] || 0}px,${i * 9}px) rotate(${[-1.5, 4.5, -5, 7][i] || 0}deg) scale(${1 - i * .025})`; e.style.opacity = i > 3 ? 0 : 1; }); pon(); let x0 = null, dx = 0; const pasa = s => { const e = f[0]; e.style.transform = `translate(${s * 130}%,-20px) rotate(${s * 24}deg)`; setTimeout(() => { f.push(f.shift()); pon(); }, 330); };
  po.addEventListener('pointerdown', e => { x0 = e.clientX; dx = 0; }); addEventListener('pointermove', e => { if (x0 === null) return; dx = e.clientX - x0; f[0].style.transform = `translate(${dx}px,0) rotate(${dx * .06}deg)`; }); const su = e => { if (x0 === null) return; x0 = null; if (Math.abs(dx) > 50) pasa(Math.sign(dx)); else if (Math.abs(dx) < 6 && e.type === 'pointerup') pasa(1); else pon(); }; addEventListener('pointerup', su); addEventListener('pointercancel', su); $$('img', po).forEach(i => i.draggable = false);
  new IntersectionObserver((l, o) => { if (l[0].isIntersecting) { o.disconnect(); setTimeout(() => pasa(1), 1900); } }, {threshold: .7}).observe(po); }
// carrusel con profundidad
const co = $('#cof'); if (co) { const g = $$('img', co), m = () => { const c = co.getBoundingClientRect(), k = c.left + c.width / 2; g.forEach(e => { const w = e.offsetWidth, d = (e.offsetLeft - co.scrollLeft + w / 2 + c.left - k - (co.offsetLeft || 0)) / w, q = Math.max(-1.4, Math.min(1.4, d)); e.style.transform = `perspective(800px) rotateY(${q * -34}deg) scale(${1 - Math.abs(q) * .13})`; e.style.zIndex = 9 - Math.round(Math.abs(q) * 4); }); }; co.addEventListener('scroll', () => requestAnimationFrame(m), {passive: true}); addEventListener('load', () => { co.scrollLeft = g[1].offsetLeft - g[0].offsetLeft; m(); }); m(); }
// rasca
const ra = $('#ras'); if (ra) { const c = $('canvas', ra), n = 400; c.width = n; c.height = 368; const x = c.getContext('2d', {willReadFrequently: true}), g = x.createLinearGradient(0, 0, n, 368); [[0, D.v.g1], [.3, D.v.g3], [.5, D.v.g1], [.7, D.v.g2], [1, D.v.g3]].forEach(p => g.addColorStop(...p)); x.save(); x.scale(4, 4); x.clip(new Path2D(cz)); x.scale(.25, .25); x.fillStyle = g; x.fillRect(0, 0, n, 368); x.globalAlpha = .1; for (let i = 0; i < 2600; i++) { x.fillStyle = i % 2 ? '#fff' : '#000'; x.fillRect(rnd(0, n), rnd(0, 368), 2, 2); } x.globalAlpha = 1; x.restore(); document.fonts.load(`600 90px "${fl}"`, ini).then(() => { x.globalCompositeOperation = 'source-atop'; x.textAlign = 'center'; x.font = `600 ${ini.length > 1 ? 82 : 120}px "${fl}"`; x.fillStyle = 'rgba(255,255,255,.55)'; x.fillText(ini, n / 2 + 1.5, 208 + 1.5); x.fillStyle = 'rgba(70,45,20,.62)'; x.fillText(ini, n / 2, 208); });
  let d = 0, l, h = 0; const listo = () => { if (ra.classList.contains('ya')) return; ra.classList.add('ya'); $('#ayu').textContent = '¡Te esperamos!'.replace('Te esperamos', XV ? 'Te espero' : 'Te esperamos'); const [X, Y] = donde('#ras'); for (let i = 0; i < 40; i++) { pieza(X, Y, 1); if (i < 24) chispa(X + rnd(-90, 90), Y + rnd(-60, 60), 1.4); } anda(); }, p = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * n, (e.clientY - r.top) / r.height * 368]; };
  c.addEventListener('pointerdown', e => { d = 1; l = p(e); c.setPointerCapture(e.pointerId); }); c.addEventListener('pointermove', e => { if (!d) return; const q = p(e); x.globalCompositeOperation = 'destination-out'; x.lineWidth = 62; x.lineCap = 'round'; x.beginPath(); x.moveTo(...l); x.lineTo(...q); x.stroke(); l = q; if (Math.random() < .5) { chispa(e.clientX, e.clientY, .6); anda(); } if (++h % 9 === 0) { const a = x.getImageData(0, 0, n, 368).data; let v = 0, t = 0; for (let i = 3; i < a.length; i += 640) { t++; if (a[i] > 40) v++; } if (v / t < .42) listo(); } }); c.addEventListener('pointerup', () => { d = 0; }); c.addEventListener('keydown', e => { if (e.key === 'Enter') listo(); }); }
// confirmar
let si = 1, ca = 1; $$('[data-si]').forEach(b => b.onclick = () => { si = +b.dataset.si; $$('[data-si]').forEach(o => o.classList.toggle('x', o === b)); $('#can').style.visibility = si ? '' : 'hidden'; }); $$('[data-m]').forEach(b => b.onclick = () => { ca = Math.max(1, Math.min(D.max || 6, ca + +b.dataset.m)); $('#cu').textContent = ca; });
$('#form').onsubmit = e => { e.preventDefault(); const n = $('#nom').value.trim(); if (!n) { $('#err').textContent = 'Escribe tu nombre para confirmar.'; $('#nom').focus(); return; } open('https://wa.me/' + D.wa + '?text=' + encodeURIComponent(si ? `Hola, soy ${n}. Confirmo mi asistencia a ${XV ? 'los XV' : 'la boda'} de ${juntos}. ${ca > 1 ? `Vamos ${ca} personas.` : 'Voy yo.'}` : `Hola, soy ${n}. No podré ir a ${XV ? 'los XV' : 'la boda'} de ${juntos}, ¡les deseo lo mejor!`), '_blank'); };
window.__fin = fin;
})();
