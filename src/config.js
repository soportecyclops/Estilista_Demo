import { crearTiempo } from './motor/tiempo.js';
import { crearTurnero } from './motor/turnero.js';

export const T = crearTiempo({
  paso: 60, abre: 600, cierra: 1140, abierto: (d) => d >= 2 && d <= 6,
  textoAbierto: 'Estudio abierto', verbo: 'cerramos',
  servicios: [
    { id: 'entrevista', n: 'Entrevista y fecha', p: 0, m: 30, d: '30 min, por videollamada o en el estudio' },
    { id: 'prueba', n: 'Prueba de diseño', p: 0, m: 120, d: '2 horas en el estudio' },
    { id: 'madrinas', n: 'Cronograma para madrinas', p: 0, m: 45, d: '45 min' },
  ],
  equipo: [],
});
export const turnero = crearTurnero({
  T, WA: '5491133221100', negocio: 'Sofía Rinaldi Make Up & Hair', lugar: 'Av. Callao 1500\\, Recoleta\\, CABA',
  tituloServicio: 'Elegí qué querés agendar', prefijoNota: 'Look',
  campos: [
    { id: 'fecha', label: 'Fecha del evento', tipo: 'text', req: true, err: 'Decinos la fecha del evento (aunque sea el mes).' },
    { id: 'tel', label: 'Teléfono (WhatsApp)', tipo: 'tel', auto: 'tel', req: true, err: 'Dejanos un teléfono para confirmarte.' },
  ],
  etiquetaNota: '¿Algo que deba saber?', placeholderNota: 'Lugar del evento, cantidad de madrinas, piel sensible, referencias de looks.',
  mensaje: (est, c) => 'Hola Sofía, soy ' + est.nombre + '. Quiero agendar «' + c.servicio.n + '» el ' + c.cuando + '. Mi evento es el ' + (est.campos.fecha || '-') + '. Mi teléfono: ' + (est.campos.tel || '-') + '.' + (est.nota ? ' ' + est.nota : ''),
  notaDemo: 'Demo: la cita no queda registrada hasta que Sofía la confirme. La fecha del evento se congela con una seña del 30%.',
});
