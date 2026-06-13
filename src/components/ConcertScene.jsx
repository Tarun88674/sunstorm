import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const COLORS = [0x00FF88, 0x00FFFF, 0xFF0044, 0x0088FF, 0xFFFFFF, 0xFF00FF, 0xFFFF00];

export default function ConcertScene() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    let animId;

    try {
      const rect = parent.getBoundingClientRect();
      const W = rect.width || parent.offsetWidth || 600;
      const H = rect.height || parent.offsetHeight || 400;

      const R = new THREE.WebGLRenderer({ canvas, antialias: true });
      R.setPixelRatio(Math.min(devicePixelRatio, 2));
      R.setSize(W, H);
      R.setClearColor(0x000008, 1);

      const S = new THREE.Scene();
      S.fog = new THREE.FogExp2(0x000010, 0.012);

      const C = new THREE.PerspectiveCamera(72, W / H, 0.1, 200);
      C.position.set(0, 2, 10);
      C.lookAt(0, 5, -15);

      /* ── helpers ─────────────────────────────────── */
      const addBlend = { blending: THREE.AdditiveBlending, depthWrite: false, transparent: true };

      function lineMat(color, opacity = 0.85) {
        return new THREE.LineBasicMaterial({ color, opacity, ...addBlend });
      }

      function makeLine(p1, p2, color) {
        const geo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(...p1),
          new THREE.Vector3(...p2),
        ]);
        return new THREE.Line(geo, lineMat(color));
      }

      function setLine(line, p1, p2) {
        const attr = line.geometry.attributes.position;
        attr.setXYZ(0, ...p1);
        attr.setXYZ(1, ...p2);
        attr.needsUpdate = true;
      }

      /* ── FAN BEAMS (from stage, Laserface signature) ─ */
      const ORIGIN = [0, 0.5, -20];
      const fans = [];
      for (let i = 0; i < 22; i++) {
        const t = i / 22;
        const baseAngle = (t - 0.5) * Math.PI * 1.1;
        const color = COLORS[i % COLORS.length];
        const line = makeLine(ORIGIN, [Math.sin(baseAngle) * 22, 14, 8], color);
        S.add(line);
        fans.push({ line, baseAngle, t, idx: i });
      }

      /* ── HORIZONTAL SCAN BEAMS ─────────────────────── */
      const scans = [];
      for (let i = 0; i < 8; i++) {
        const y   = 1.2 + i * 1.3;
        const z   = -6 - i * 1.8;
        const color = COLORS[i % COLORS.length];
        const line = makeLine([-22, y, z], [22, y, z], color);
        S.add(line);
        scans.push({ line, phase: i * 0.75, baseY: y, z });
      }

      /* ── VERTICAL STROBE BEAMS ─────────────────────── */
      const strobes = [];
      [-10, -6, -2, 2, 6, 10].forEach((x, i) => {
        const line = makeLine([x, -2, -16], [x, 20, -16], COLORS[i % COLORS.length]);
        S.add(line);
        strobes.push({ line, phase: i * 0.95, x });
      });

      /* ── TUNNEL RINGS ──────────────────────────────── */
      const rings = [];
      const RING_N = 18;
      for (let i = 0; i < RING_N; i++) {
        const r = 5 + (i % 4) * 1.5;
        const pts = Array.from({ length: 65 }, (_, j) => {
          const a = (j / 64) * Math.PI * 2;
          return new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r + 3, 0);
        });
        const geo = new THREE.BufferGeometry().setFromPoints(pts);
        const ring = new THREE.Line(geo, lineMat(COLORS[i % COLORS.length], 0.65));
        ring.position.z = -i * 3.5 - 4;
        ring.userData = { speed: 0.7 + (i % 3) * 0.35 };
        S.add(ring);
        rings.push(ring);
      }

      /* ── X-CROSS BEAMS (crisscross Laserface look) ─── */
      const crosses = [];
      for (let i = 0; i < 6; i++) {
        const z = -8 - i * 4;
        const color = COLORS[i % COLORS.length];
        const l1 = makeLine([-18, -1, z], [18, 16, z], color);
        const l2 = makeLine([18, -1, z], [-18, 16, z], color);
        S.add(l1); S.add(l2);
        crosses.push({ l1, l2, phase: i * 0.6, z });
      }

      /* ── FLOOR GRID ────────────────────────────────── */
      const G = 30, DIV = 22, STEP = G / DIV;
      const gDim  = lineMat(0x00FF44, 0.1);
      const gBrt  = lineMat(0x00FF88, 0.38);
      for (let i = 0; i <= DIV; i++) {
        const bright = i % 5 === 0;
        const mat = bright ? gBrt : gDim;
        const z2 = -G / 2 + i * STEP;
        const x2 = -G / 2 + i * STEP;
        S.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(-G/2, -2, z2), new THREE.Vector3(G/2, -2, z2)]), mat.clone()));
        S.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(x2, -2, -G/2), new THREE.Vector3(x2, -2, G/2)]), mat.clone()));
      }

      /* ── WIREFRAME SHAPES ──────────────────────────── */
      const shapes = [];
      [
        { g: new THREE.OctahedronGeometry(2.8, 0),  p: [0, 4, -12],   spd: 0.4 },
        { g: new THREE.IcosahedronGeometry(2.2, 0), p: [-8, 4, -9],   spd: 0.65 },
        { g: new THREE.IcosahedronGeometry(2.2, 0), p: [8, 4, -9],    spd: 0.5  },
        { g: new THREE.TetrahedronGeometry(2.5, 0), p: [0, 1.5, -24], spd: 0.25 },
      ].forEach((s, i) => {
        const mesh = new THREE.LineSegments(
          new THREE.EdgesGeometry(s.g),
          lineMat(COLORS[(i * 2) % COLORS.length], 0.8)
        );
        mesh.position.set(...s.p);
        mesh.userData.spd = s.spd;
        S.add(mesh);
        shapes.push(mesh);
      });

      /* ── SCATTERED LASER DUST ──────────────────────── */
      const DUST = 700;
      const dPos = new Float32Array(DUST * 3);
      const dCol = new Float32Array(DUST * 3);
      for (let i = 0; i < DUST; i++) {
        dPos[i*3]   = (Math.random() - .5) * 44;
        dPos[i*3+1] = Math.random() * 20;
        dPos[i*3+2] = -Math.random() * 35;
        const c = new THREE.Color(COLORS[i % COLORS.length]);
        dCol[i*3] = c.r; dCol[i*3+1] = c.g; dCol[i*3+2] = c.b;
      }
      const dGeo = new THREE.BufferGeometry();
      dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
      dGeo.setAttribute('color',    new THREE.BufferAttribute(dCol, 3));
      S.add(new THREE.Points(dGeo, new THREE.PointsMaterial({
        size: 0.09, vertexColors: true, opacity: 0.5, ...addBlend
      })));

      /* ── RESIZE ────────────────────────────────────── */
      const onResize = () => {
        const r2 = parent.getBoundingClientRect();
        const w = r2.width || 600, h = r2.height || 400;
        R.setSize(w, h); C.aspect = w / h; C.updateProjectionMatrix();
      };
      window.addEventListener('resize', onResize);

      /* ── ANIMATE ───────────────────────────────────── */
      function animate() {
        animId = requestAnimationFrame(animate);
        const t = Date.now() * 0.001;

        // Fan beams — sweep + color cycle
        fans.forEach((f, i) => {
          const sweep   = Math.sin(t * 0.55 + f.t * Math.PI * 2) * 0.85;
          const angle   = f.baseAngle + sweep;
          const endX    = Math.sin(angle) * 24;
          const endY    = 9 + Math.abs(Math.sin(t * 1.1 + i * 0.22)) * 8;
          const endZ    = 10 + Math.sin(t * 0.7 + i * 0.15) * 3;
          setLine(f.line, ORIGIN, [endX, endY, endZ]);
          f.line.material.color.setHSL((t * 0.045 + f.t * 0.85) % 1, 1, 0.6);
          f.line.material.opacity = 0.35 + Math.abs(Math.sin(t * 2.5 + i * 0.42)) * 0.55;
        });

        // Scan beams — rotate around Y axis
        scans.forEach((s, i) => {
          const ang  = Math.sin(t * 0.95 + s.phase) * Math.PI * 0.38;
          const half = 20;
          const newY = s.baseY + Math.sin(t * 0.4 + s.phase) * 0.5;
          setLine(s.line,
            [-Math.cos(ang)*half, newY, s.z - Math.sin(ang)*half],
            [ Math.cos(ang)*half, newY, s.z + Math.sin(ang)*half]);
          s.line.material.color.setHSL((t * 0.055 + i * 0.135) % 1, 1, 0.65);
          s.line.material.opacity = 0.25 + Math.abs(Math.sin(t * 3.2 + s.phase)) * 0.65;
        });

        // X-cross beams sweep
        crosses.forEach((cr, i) => {
          const shift = Math.sin(t * 1.1 + cr.phase) * 5;
          setLine(cr.l1, [-18 + shift, -1, cr.z], [18 + shift, 16, cr.z]);
          setLine(cr.l2, [18 - shift, -1, cr.z],  [-18 - shift, 16, cr.z]);
          const hue = (t * 0.06 + i * 0.17) % 1;
          cr.l1.material.color.setHSL(hue, 1, 0.6);
          cr.l2.material.color.setHSL(hue, 1, 0.6);
          cr.l1.material.opacity = cr.l2.material.opacity =
            0.2 + Math.abs(Math.sin(t * 2 + cr.phase)) * 0.55;
        });

        // Strobes pulse on beat
        strobes.forEach((s, i) => {
          const on = Math.sin(t * 4.5 + s.phase) > 0.2;
          s.line.material.opacity = on ? 0.55 + Math.random() * 0.35 : 0.04;
          s.line.material.color.setHSL((t * 0.035 + i * 0.17) % 1, 1, 0.7);
        });

        // Tunnel rings fly toward camera and loop back
        rings.forEach((ring, i) => {
          ring.position.z += ring.userData.speed * 0.055;
          if (ring.position.z > 10) ring.position.z = -RING_N * 3.5 - 4;
          ring.rotation.z = t * 0.18 * (i % 2 ? 1 : -1);
          ring.rotation.x = t * 0.09 * (i % 3 ? 1 : -1);
          ring.material.opacity = 0.2 + Math.abs(Math.sin(t * 1.4 + i * 0.5)) * 0.5;
          ring.material.color.setHSL((t * 0.035 + i * 0.055) % 1, 1, 0.65);
        });

        // Shapes spin
        shapes.forEach((sh, i) => {
          sh.rotation.x = t * sh.userData.spd * 0.45;
          sh.rotation.y = t * sh.userData.spd;
          sh.rotation.z = t * sh.userData.spd * 0.22;
          sh.material.opacity = 0.45 + Math.sin(t * 1.4 + i) * 0.3;
          sh.material.color.setHSL((t * 0.042 + i * 0.26) % 1, 1, 0.65);
        });

        // Camera sway
        C.position.x = Math.sin(t * 0.13) * 1.8;
        C.position.y = 2 + Math.sin(t * 0.18) * 0.6;
        C.lookAt(0, 5, -15);

        R.render(S, C);
      }
      animate();

      return () => {
        cancelAnimationFrame(animId);
        window.removeEventListener('resize', onResize);
        R.dispose();
      };
    } catch (e) { console.error('Laserface scene:', e); }
  }, []);

  return <canvas ref={ref} style={{ width: '100%', height: '100%', display: 'block' }} />;
}
