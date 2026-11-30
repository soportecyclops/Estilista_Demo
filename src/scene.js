/* Sofía Rinaldi: labial dorado con barra que sube, polvera con paleta que se abre, reloj de timing y pigmento en órbita. */
import { EscenaBase, THREE, brillo, particulas } from './motor/base3d.js';

export class Escena extends EscenaBase {
  constructor(canvas, o = {}) {
    super(canvas, { ...o, fondo: 0x140a10, bloomBase: 0.25, exposicion: 0.85, fov: 30, envInt: 0.9, extraS: { abre: 0.3, paleta: 0.2, reloj: 0, brillo: 0.3, gira: 0 } });
  }
  construir(scene, grupo) {
    scene.fog = new THREE.FogExp2(0x140a10, 0.02);
    const oro = new THREE.MeshStandardMaterial({ color: 0xd9b27a, metalness: 1, roughness: 0.22, envMapIntensity: 1.5 });
    const negro = new THREE.MeshPhysicalMaterial({ color: 0x1a1014, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 1 });
    // pedestal
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.5, 0.4, 80), new THREE.MeshStandardMaterial({ color: 0x2a1621, roughness: 0.3, metalness: 0.5, envMapIntensity: 0.9 }));
    ped.position.y = -2.7; grupo.add(ped);
    const aro = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.03, 8, 140), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 1.05, 0.6) }));
    aro.rotation.x = Math.PI / 2; aro.position.y = -2.5; grupo.add(aro);
    // labial
    const lab = (this.lab = new THREE.Group()); grupo.add(lab);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.66, 1.3, 48), oro); base.position.y = -1.85; lab.add(base);
    const manga = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 1.6, 48), negro); manga.position.y = -0.4; lab.add(manga);
    const anillo = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.64, 0.16, 48), oro); anillo.position.y = 0.45; lab.add(anillo);
    const bg = new THREE.CylinderGeometry(0.46, 0.46, 1.5, 40, 1); const bp = bg.attributes.position;
    for (let i = 0; i < bp.count; i++) { if (bp.getY(i) > 0) bp.setY(i, bp.getY(i) + bp.getX(i) * 0.9 + 0.1); }
    bg.computeVertexNormals();
    this.barra = new THREE.Mesh(bg, new THREE.MeshPhysicalMaterial({ color: 0x9c1f3d, roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.2, envMapIntensity: 0.7, emissive: 0x000000 }));
    lab.add(this.barra);
    lab.position.set(-0.6, 0, -0.5);
    // polvera con tapa articulada
    const pol = (this.pol = new THREE.Group()); grupo.add(pol);
    const cuerpo = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.05, 0.4, 72), oro); pol.add(cuerpo);
    const bandeja = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, 0.05, 72), negro); bandeja.position.y = 0.21; pol.add(bandeja);
    [[-0.75, 0.55, 0xc98080], [0.75, 0.55, 0xd9a98a], [-0.75, -0.55, 0x8a2342], [0.75, -0.55, 0xe4c08a]].forEach(([x, z, c]) => {
      const d = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.1, 40), new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.8, sheen: 0.2, envMapIntensity: 0.2 }));
      d.position.set(x, 0.26, z); pol.add(d);
    });
    this.bisagra = new THREE.Group(); this.bisagra.position.set(0, 0.2, -2.0); pol.add(this.bisagra);
    const tapa = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.05, 0.18, 72), oro); tapa.position.set(0, 0.09, 2.0); this.bisagra.add(tapa);
    pol.position.set(0.6, -2.35, 2.6); pol.rotation.x = 0.25;
    // reloj: anillo con marcas
    const reloj = (this.reloj = new THREE.Group()); grupo.add(reloj);
    for (let i = 0; i < 12; i++) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(i % 3 === 0 ? 0.08 : 0.04, i % 3 === 0 ? 0.5 : 0.28, 0.04), new THREE.MeshBasicMaterial({ color: new THREE.Color(0, 0, 0), transparent: true }));
      const a = (i / 12) * Math.PI * 2; m.position.set(Math.sin(a) * 3.3, Math.cos(a) * 3.3, 0); m.rotation.z = -a; reloj.add(m);
    }
    this.aguja = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.6, 0.03), new THREE.MeshBasicMaterial({ color: new THREE.Color(0, 0, 0), transparent: true })); this.aguja.geometry.translate(0, 1.3, 0); reloj.add(this.aguja);
    reloj.position.set(0, 0.2, -2.2);
    // pigmento en órbita
    this.orbes = new THREE.InstancedMesh(new THREE.SphereGeometry(0.09, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true }), 60);
    const cols = [0xc98080, 0xe4c08a, 0x8a2342, 0xd9a98a]; this.orbeP = [];
    for (let i = 0; i < 60; i++) { this.orbes.setColorAt(i, new THREE.Color(cols[i % 4]).multiplyScalar(1.6)); this.orbeP.push([Math.random() * 6.28, 2.2 + Math.random() * 2, -1.5 + Math.random() * 3.4, 0.3 + Math.random() * 0.5]); }
    grupo.add(this.orbes); this.dummy = new THREE.Object3D();
    // luces
    scene.add(new THREE.AmbientLight(0xd0a0b0, 0.3));
    this.key = new THREE.SpotLight(0xfff0e0, 10, 40, 0.55, 0.6, 1.4); this.key.position.set(-5, 9, 8); this.key.target.position.set(0, 0.5, 0); scene.add(this.key, this.key.target);
    this.rim = new THREE.PointLight(0xe4c08a, 18, 20, 1.6); this.rim.position.set(6, 2, -4); scene.add(this.rim);
    this.halo = brillo(scene, '228,192,138', 0, 1, -6, 20, 0);
    this.polvo = particulas({ n: this.movil ? 50 : 140, caja: [14, 10, 10], color: [1, 0.85, 0.6], alfa: 0.35, sube: 0.08, tam: [1.2, 2.4], px: this.renderer.getPixelRatio() });
    this.polvo.position.y = 1; scene.add(this.polvo);
  }
  puntosPx() { return [this.polvo]; }
  actualizar(u, dt, S) {
    const ig = S.ignite;
    this.lab.rotation.y = S.gira + u * 0.08; this.pol.rotation.y = -S.gira * 0.4 + 0.2;
    this.key.intensity = 10 * ig; this.rim.intensity = 18 * ig * (0.5 + S.brillo);
    this.halo.opacity = (0.05 + S.brillo * 0.1) * ig;
    const e = S.brillo * 0.2; this.barra.material.emissive.setRGB(e * 0.6, e * 0.05, e * 0.1);
    this.barra.position.y = 0.45 + S.abre * 0.55 - 0.9 + 0.9;
    this.barra.position.y = -0.1 + S.abre * 1.0;
    this.bisagra.rotation.x = -S.paleta * 1.6;
    const r = S.reloj; this.reloj.visible = r > 0.01;
    this.reloj.children.forEach((m) => { m.material.opacity = r; m.material.color.setRGB(1.6 * ig, 1.2 * ig, 0.7 * ig); });
    this.aguja.rotation.z = -u * 0.8;
    const o = Math.max(S.reloj * 0.8, S.paleta * 0.6); this.orbes.visible = o > 0.02; this.orbes.material.opacity = o;
    for (let i = 0; i < 60; i++) {
      const p = this.orbeP[i], a = p[0] + u * p[3];
      this.dummy.position.set(Math.cos(a) * p[1], -1 + p[2] + Math.sin(u * p[3] * 2 + i) * 0.3, Math.sin(a) * p[1] * 0.6);
      this.dummy.updateMatrix(); this.orbes.setMatrixAt(i, this.dummy.matrix);
    }
    this.orbes.instanceMatrix.needsUpdate = true;
    this.polvo.material.uniforms.uT.value = u;
  }
}
