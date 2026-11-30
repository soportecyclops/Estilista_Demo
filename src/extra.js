/* "Armá tu look": evento + piel + labios → rostro SVG, prueba, tiempos y reserva. */
const EV = {
  novia: { n: 'Pack Novia Integral', srv: 'prueba', ant: '6 a 8 meses', dur: '3 a 4 horas el día del evento', tx: 'Prueba un mes antes, pestañas individuales y peinado de alta fijación.' },
  civil: { n: 'Civil y evento social', srv: 'entrevista', ant: '2 a 3 meses', dur: '1 hora y media', tx: 'Look pulido y fotogénico, ideal para civil, egresos o invitadas.' },
  madrina: { n: 'Madrinas y acompañantes', srv: 'madrinas', ant: '3 a 4 meses', dur: 'según el cronograma', tx: 'Cronograma exacto para preparar a tu mamá, hermanas o amigas en el mismo lugar.' },
};
const PIEL = { luminosa: ['Luminosa', '#f1cdb4', '.0'], natural: ['Natural', '#e7bea1', '.0'], mate: ['Mate satinada', '#e2b697', '.0'] };
const LAB = { nude: ['Nude rosado', '#c98080'], rosa: ['Rosa', '#d4607c'], vino: ['Vino', '#8a2342'], rojo: ['Rojo clásico', '#b3122c'] };
const SVG = `
<svg class="mk-svg" viewBox="0 0 520 280" role="img" aria-labelledby="mk-t" focusable="false">
  <title id="mk-t">Rostro con el acabado de piel y el color de labios elegidos</title>
  <defs><radialGradient id="mk-pg" cx=".5" cy=".4" r=".7"><stop id="mk-p1" offset="0" stop-color="#f1cdb4"/><stop id="mk-p2" offset="1" stop-color="#d9a98a"/></radialGradient></defs>
  <ellipse cx="260" cy="130" rx="105" ry="124" fill="url(#mk-pg)"/>
  <ellipse cx="205" cy="150" rx="22" ry="13" fill="#e58a98" opacity=".35"/><ellipse cx="315" cy="150" rx="22" ry="13" fill="#e58a98" opacity=".35"/>
  <path d="M200 108q22-18 46 0" fill="none" stroke="#3a2418" stroke-width="3" stroke-linecap="round"/><path d="M274 108q22-18 46 0" fill="none" stroke="#3a2418" stroke-width="3" stroke-linecap="round"/>
  <path d="M206 124q18 10 38 0" fill="none" stroke="#2a1810" stroke-width="3" stroke-linecap="round"/><path d="M276 124q18 10 38 0" fill="none" stroke="#2a1810" stroke-width="3" stroke-linecap="round"/>
  <path d="M260 128v26q-8 6 0 8" fill="none" stroke="#c28f74" stroke-width="2" stroke-linecap="round"/>
  <path id="mk-lab" d="M222 190q20-14 38-4 18-10 38 4-18 24-38 24t-38-24z" fill="#c98080"/>
  <path id="mk-brillo" d="M240 188q20-8 40 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/>
  <text id="mk-t2" x="260" y="270" text-anchor="middle" class="s-v"></text>
</svg>`;

export function iniciarLook({ gsap: g, turnero, irA, quieto }) {
  const raiz = document.getElementById('armar'); if (!raiz) return;
  raiz.querySelector('.armar__escena').insertAdjacentHTML('afterbegin', SVG);
  const $ = (s) => raiz.querySelector(s);
  const sel = { ev: 'novia', piel: 'luminosa', lab: 'nude' };
  function pintar() {
    const e = EV[sel.ev], p = PIEL[sel.piel], l = LAB[sel.lab];
    $('#mk-p1').setAttribute('stop-color', p[1]); $('#mk-lab').setAttribute('fill', l[1]);
    $('#mk-brillo').setAttribute('opacity', sel.piel === 'mate' ? 0 : sel.piel === 'luminosa' ? 0.7 : 0.35);
    $('#mk-t2').textContent = e.n;
    if (!quieto) g.fromTo('#mk-lab', { opacity: 0.3 }, { opacity: 1, duration: 0.5, ease: 'power2.out' });
    $('#armar-lectura').innerHTML =
      '<li><b>Servicio</b><span>' + e.n + '. <em>' + e.tx + '</em></span></li>' +
      '<li><b>Piel</b><span>' + p[0] + '. <em>' + (sel.piel === 'luminosa' ? 'Preparación con alta cosmética para que brille sin verse grasa.' : sel.piel === 'mate' ? 'Base de larga duración, ideal para fotos con flash y calor.' : 'Cobertura ligera: tu cara sigue siendo tu cara.') + '</em></span></li>' +
      '<li><b>Labios</b><span>' + l[0] + ' <em>se prueba y se anota con el producto exacto</em></span></li>' +
      '<li><b>Reservá</b><span>Con ' + e.ant + ' de anticipación <em>· ' + e.dur + '</em></span></li>';
    const b = $('#armar-reservar'); b.dataset.srv = e.srv;
    b.dataset.nota = 'Look: ' + e.n + ' · piel ' + p[0].toLowerCase() + ' · labios ' + l[0].toLowerCase();
  }
  raiz.querySelectorAll('input[type=radio]').forEach((i) => i.addEventListener('change', () => { sel[i.name] = i.value; pintar(); }));
  $('#armar-reservar').addEventListener('click', (e) => { const d = e.currentTarget.dataset; turnero.preparar(d.srv, d.nota); irA('#turnero'); });
  pintar();
}
