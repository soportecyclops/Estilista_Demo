import { gsap } from 'gsap';
import './motor/motor.css';
import './tema.css';
import { iniciar } from './motor/motor.js';
import { crearSonido } from './motor/sonido.js';
import { T, turnero } from './config.js';
import { iniciarLook } from './extra.js';

const PRE = {
  hero:  { camZ: 15, camY: 1.8, orbita: 0.25, lookY: 0, offX: -0.22, offY: 0, tilt: 0.08, abre: 0.35, paleta: 0.2, reloj: 0, brillo: 0.3, gira: 0, bloom: 1 },
  t1:    { camZ: 16, camY: 2.2, orbita: -0.3, lookY: -0.8, offX: -0.22, offY: 0, tilt: 0.04, abre: 0, paleta: 1, reloj: 0, brillo: 0.25, gira: 0.5, bloom: 1 },
  t2:    { camZ: 15, camY: 1, orbita: 0.4, lookY: 0, offX: -0.22, offY: 0, tilt: 0.03, abre: 0.3, paleta: 0.5, reloj: 1, brillo: 0.25, gira: 1.0, bloom: 1 },
  t3:    { camZ: 16.5, camY: 2.4, orbita: 0.2, lookY: -0.2, offX: -0.22, offY: 0, tilt: 0.04, abre: 1, paleta: 1, reloj: 0, brillo: 0.3, gira: 1.5, bloom: 1.05 },
  t4:    { camZ: 15.5, camY: 1.2, orbita: 0.6, lookY: 0.2, offX: -0.23, offY: 0, tilt: 0.05, abre: 1, paleta: 0.6, reloj: 0, brillo: 1.1, gira: 2.1, bloom: 1.15 },
  fuera: { camZ: 22, camY: 1, orbita: 0.8, lookY: 0.2, offX: -0.3, offY: 0, tilt: 0.05, abre: 0.6, paleta: 0.4, reloj: 0, brillo: 0.5, gira: 2.4, bloom: 0.8 },
};
const sonido = crearSonido({});
iniciar({
  clave: 'rinaldi', T, turnero, PRE, sonido,
  escena: () => import('./scene.js'),
  camEntrada: 30, volverA: 't4', apagarEn: '#oficio',
  fases: [['Prueba', '1 mes antes'], ['Timing', 'por escrito'], ['Maletín', 'premium'], ['Retoque', 'final']],
  duraciones: [2.4, 1.8, 1.8, 2.2],
  encender(escena, g, quieto) {
    const S = escena.S;
    if (quieto) { S.ignite = 1; escena.dibujar(0); return g.timeline(); }
    return g.timeline().to(S, { ignite: 1, duration: 1.6, ease: 'power2.inOut' });
  },
  intro: {
    colores: ['#E4C08A', '#D98AA0'],
    html: `<div class="intro__caja">
      <svg class="intro__dibujo" viewBox="0 0 320 120" aria-hidden="true" focusable="false"><path class="d" d="M20 100H300"/><path class="d s r" d="M130 100V60h60v40M140 60V34l20-14 20 14v26"/></svg>
      <p class="intro__marca">Sofía Rinaldi<small>Make Up &amp; Hair</small></p>
      <p class="intro__cuenta"><span id="intro-n">0</span>%</p>
      <button type="button" class="golpe intro__entrar" disabled>Entrar al estudio</button>
    </div>`,
  },
  modulos: [iniciarLook],
});
