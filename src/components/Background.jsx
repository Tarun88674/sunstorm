import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Background() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    R.setPixelRatio(Math.min(devicePixelRatio, 2));
    R.setSize(innerWidth, innerHeight);

    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.1, 1000);
    cam.position.z = 35;

    // Particles
    const pGeo = new THREE.BufferGeometry();
    const N = 4000;
    const pos = new Float32Array(N * 3);
    const col = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - .5) * 350;
      pos[i * 3 + 1] = (Math.random() - .5) * 350;
      pos[i * 3 + 2] = (Math.random() - .5) * 350;
      const r = Math.random();
      if (r > .45) { col[i*3]=1; col[i*3+1]=.85; col[i*3+2]=0; }
      else if (r > .2) { col[i*3]=0; col[i*3+1]=.75; col[i*3+2]=1; }
      else { col[i*3]=1; col[i*3+1]=1; col[i*3+2]=1; }
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const stars = new THREE.Points(pGeo,
      new THREE.PointsMaterial({ size: .35, vertexColors: true, transparent: true, opacity: .75, sizeAttenuation: true }));
    scene.add(stars);

    const ico = new THREE.Mesh(
      new THREE.IcosahedronGeometry(9, 1),
      new THREE.MeshBasicMaterial({ color: 0xFFD700, wireframe: true, transparent: true, opacity: .07 }));
    scene.add(ico);

    const torus1 = new THREE.Mesh(
      new THREE.TorusGeometry(16, .25, 16, 120),
      new THREE.MeshBasicMaterial({ color: 0x0099FF, wireframe: true, transparent: true, opacity: .1 }));
    torus1.rotation.x = Math.PI / 3;
    scene.add(torus1);

    const torus2 = new THREE.Mesh(
      new THREE.TorusGeometry(22, .15, 8, 120),
      new THREE.MeshBasicMaterial({ color: 0xFFD700, wireframe: true, transparent: true, opacity: .055 }));
    torus2.rotation.x = Math.PI / 5;
    torus2.rotation.z = Math.PI / 4;
    scene.add(torus2);

    const octa = new THREE.Mesh(
      new THREE.OctahedronGeometry(5, 0),
      new THREE.MeshBasicMaterial({ color: 0x00BFFF, wireframe: true, transparent: true, opacity: .06 }));
    scene.add(octa);

    const orbs = [];
    for (let i = 0; i < 6; i++) {
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(.4, 8, 8),
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xFFD700 : 0x00BFFF, transparent: true, opacity: .6 }));
      const angle = (i / 6) * Math.PI * 2;
      orb.position.set(Math.cos(angle) * 12, Math.sin(angle * 1.3) * 4, Math.sin(angle) * 12);
      orb.userData = { speed: .5 + i * .1, angle, radius: 12 };
      scene.add(orb);
      orbs.push(orb);
    }

    let mx = 0, my = 0, scrollY = 0;
    const onMouse = e => { mx = (e.clientX / innerWidth - .5) * 2; my = (e.clientY / innerHeight - .5) * 2; };
    const onScroll = () => { scrollY = window.scrollY; };
    const onResize = () => {
      cam.aspect = innerWidth / innerHeight;
      cam.updateProjectionMatrix();
      R.setSize(innerWidth, innerHeight);
    };
    document.addEventListener('mousemove', onMouse);
    window.addEventListener('scroll', onScroll);
    window.addEventListener('resize', onResize);

    let animId;
    function animate() {
      animId = requestAnimationFrame(animate);
      const t = Date.now() * .001;
      stars.rotation.y = t * .025; stars.rotation.x = t * .008;
      ico.rotation.y = t * .18; ico.rotation.x = t * .09;
      torus1.rotation.z = t * .12; torus1.rotation.y = t * .04;
      torus2.rotation.y = t * .08; torus2.rotation.z = -t * .06;
      octa.rotation.x = t * .15; octa.rotation.y = t * .12;
      orbs.forEach(o => {
        o.userData.angle += .005 * o.userData.speed;
        o.position.x = Math.cos(o.userData.angle) * o.userData.radius;
        o.position.z = Math.sin(o.userData.angle) * o.userData.radius;
        o.position.y = Math.sin(t * .8 + o.userData.angle) * 5;
      });
      cam.position.x += (mx * 4 - cam.position.x) * .045;
      cam.position.y += (-my * 4 - cam.position.y) * .045;
      cam.lookAt(scene.position);
      scene.position.y = -scrollY * .018;
      R.render(scene, cam);
    }
    animate();

    return () => {
      cancelAnimationFrame(animId);
      document.removeEventListener('mousemove', onMouse);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      R.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}
    />
  );
}
