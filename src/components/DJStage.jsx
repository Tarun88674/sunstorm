import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function DJCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const wrap = canvas.parentElement;
    let animId;

    try {
      const rect = wrap.getBoundingClientRect();
      const djW = rect.width || wrap.offsetWidth || window.innerWidth;
      const djH = wrap.clientHeight || wrap.offsetHeight || 540;

      const dR = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      dR.setPixelRatio(Math.min(devicePixelRatio, 2));
      dR.setSize(djW, djH);
      dR.shadowMap.enabled = true;
      dR.shadowMap.type = THREE.PCFSoftShadowMap;

      const dScene = new THREE.Scene();
      dScene.fog = new THREE.FogExp2(0x020818, 0.028);

      const dCam = new THREE.PerspectiveCamera(55, djW / djH, 0.1, 100);
      dCam.position.set(0, 7.5, 18);
      dCam.lookAt(0, 1, 0);

      // Lights
      dScene.add(new THREE.AmbientLight(0x0a0a33, 1.8));
      const goldL = new THREE.PointLight(0xFFD700, 5, 35);
      goldL.position.set(0, 10, 5); goldL.castShadow = true; dScene.add(goldL);
      const blueL = new THREE.PointLight(0x0055FF, 4, 28);
      blueL.position.set(-13, 6, 3); dScene.add(blueL);
      const cyanL = new THREE.PointLight(0x00CCFF, 4, 28);
      cyanL.position.set(13, 6, 3); dScene.add(cyanL);
      const underL = new THREE.PointLight(0x3300FF, 2.5, 18);
      underL.position.set(0, -2, 4); dScene.add(underL);

      // Materials
      const mBlack  = new THREE.MeshPhongMaterial({ color: 0x070710, shininess: 120 });
      const mDark   = new THREE.MeshPhongMaterial({ color: 0x0c0c1c, shininess: 50 });
      const mGold   = new THREE.MeshPhongMaterial({ color: 0xFFD700, emissive: 0x442200, emissiveIntensity: .4, shininess: 250 });
      const mSilver = new THREE.MeshPhongMaterial({ color: 0xb0b0cc, shininess: 350 });
      const mBlue   = new THREE.MeshPhongMaterial({ color: 0x0044BB, emissive: 0x001144, emissiveIntensity: .3, shininess: 180 });
      const mRed    = new THREE.MeshPhongMaterial({ color: 0xFF2200, emissive: 0xAA0000, emissiveIntensity: .9, shininess: 80 });
      const mGreen  = new THREE.MeshPhongMaterial({ color: 0x00FF44, emissive: 0x004411, emissiveIntensity: .9, shininess: 80 });
      const mLEDbl  = new THREE.MeshPhongMaterial({ color: 0x00AAFF, emissive: 0x0066CC, emissiveIntensity: 1, shininess: 200 });

      function makeTT(xPos) {
        const g = new THREE.Group();
        const base = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.3, 5), mDark);
        base.receiveShadow = true; g.add(base);
        const housing = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 0.14, 64), mBlack);
        housing.position.set(-0.35, 0.22, 0.1); g.add(housing);
        const platterGrp = new THREE.Group();
        platterGrp.position.set(-0.35, 0.28, 0.1);
        platterGrp.add(new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.0, 0.09, 64),
          new THREE.MeshPhongMaterial({ color: 0x111118, shininess: 80 })));
        const vinyl = new THREE.Mesh(new THREE.CylinderGeometry(1.88, 1.88, 0.11, 64),
          new THREE.MeshPhongMaterial({ color: 0x090909, shininess: 220 }));
        vinyl.position.y = 0.1; platterGrp.add(vinyl);
        for (let i = 0; i < 8; i++) {
          const gr = new THREE.Mesh(new THREE.TorusGeometry(0.35+i*0.19, 0.013, 6, 80),
            new THREE.MeshPhongMaterial({ color: 0x181818, shininess: 60 }));
          gr.rotation.x = -Math.PI/2; gr.position.y = 0.155; platterGrp.add(gr);
        }
        const lbl = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 32), mGold);
        lbl.position.y = 0.15; platterGrp.add(lbl);
        const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.28, 8), mSilver);
        pin.position.y = 0.18; platterGrp.add(pin);
        g.add(platterGrp);
        const tPost = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.18, 0.45, 16), mSilver);
        tPost.position.set(1.75, 0.38, -1.5); g.add(tPost);
        const pBall = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 12), mSilver);
        pBall.position.set(1.75, 0.62, -1.5); g.add(pBall);
        const armGrp = new THREE.Group();
        armGrp.position.set(1.75, 0.62, -1.5);
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.025, 2.5, 8), mSilver);
        arm.rotation.z = -Math.PI/2; arm.rotation.y = -Math.PI/8;
        arm.position.set(-0.95, 0, 0.35); armGrp.add(arm);
        const hsh = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.09, 0.2), mSilver);
        hsh.position.set(-2.0, 0, 0.7); armGrp.add(hsh);
        g.add(armGrp);
        const pRail = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.04, 1.65), mBlack);
        pRail.position.set(2.25, 0.18, 0.1); g.add(pRail);
        const pSlide = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.25), mSilver);
        pSlide.position.set(2.25, 0.24, 0.1); g.add(pSlide);
        [[1.85,1.6,mRed],[2.15,1.6,mGreen],[2.15,1.1,mBlue]].forEach(([bx,bz,bm]) => {
          const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.13,0.1,16), bm);
          btn.position.set(bx, 0.2, bz); g.add(btn);
        });
        g.position.x = xPos;
        return { group: g, platterGrp, pSlide };
      }

      const tt1 = makeTT(-5.4);
      const tt2 = makeTT(5.4);
      dScene.add(tt1.group);
      dScene.add(tt2.group);

      // Mixer
      const mixG = new THREE.Group();
      const mixBase = new THREE.Mesh(new THREE.BoxGeometry(5, 0.3, 5), mDark);
      mixBase.receiveShadow = true; mixG.add(mixBase);
      const mixTop = new THREE.Mesh(new THREE.BoxGeometry(4.9, 0.07, 4.9), mBlack);
      mixTop.position.y = 0.185; mixG.add(mixTop);
      const cfTrk = new THREE.Mesh(new THREE.BoxGeometry(3, 0.045, 0.28), mBlack);
      cfTrk.position.set(0, 0.23, 1.8); mixG.add(cfTrk);
      const cfSlider = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.2, 0.4), mSilver);
      cfSlider.position.set(0, 0.32, 1.8); mixG.add(cfSlider);
      const faders = [];
      [-1.6,-0.55,0.55,1.6].forEach((fx, i) => {
        const fr = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.035, 1.7), mBlack);
        fr.position.set(fx, 0.23, 0.3); mixG.add(fr);
        const fc = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.17, 0.28), mSilver);
        fc.position.set(fx, 0.32, (Math.random()-.5)*.9);
        mixG.add(fc); faders.push({ mesh: fc, phase: i*1.4 });
      });
      const dKnobs = [];
      const kMats = [mGold, mBlue, mSilver];
      [-1.6,-0.55,0.55,1.6].forEach(fx => {
        [-0.5,-1.05,-1.6].forEach((fz,ri) => {
          const kn = new THREE.Mesh(new THREE.CylinderGeometry(0.17,0.17,0.14,16), kMats[ri]);
          kn.position.set(fx, 0.25, fz); mixG.add(kn); dKnobs.push(kn);
        });
      });
      const ledMs = [];
      const ledClrs = [0x00FF44,0x00FF44,0x88FF00,0xFFFF00,0xFF4400];
      [-1.6,-0.55,0.55,1.6].forEach(fx => {
        ledClrs.forEach((c, li) => {
          const led = new THREE.Mesh(new THREE.BoxGeometry(0.13,0.09,0.13),
            new THREE.MeshPhongMaterial({ color:c, emissive:c, emissiveIntensity:.7, shininess:100 }));
          led.position.set(fx, 0.24, -1.95+li*.2); mixG.add(led);
          ledMs.push({ mesh: led, lvl: li });
        });
      });
      dScene.add(mixG);

      // Table
      const tbl = new THREE.Mesh(new THREE.BoxGeometry(21, 0.24, 7),
        new THREE.MeshPhongMaterial({ color: 0x05050e, shininess: 70 }));
      tbl.position.set(0, -0.26, 0); tbl.receiveShadow = true; dScene.add(tbl);
      const fPanel = new THREE.Mesh(new THREE.BoxGeometry(21, 1.6, 0.2),
        new THREE.MeshPhongMaterial({ color: 0x07070f, shininess: 20 }));
      fPanel.position.set(0, -0.9, 3.6); dScene.add(fPanel);
      const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(19, 0.12, 0.14), mLEDbl);
      ledStrip.position.set(0, -1.64, 3.52); dScene.add(ledStrip);

      // EQ bars
      const eqBars = [];
      const EQ_N = 40;
      for (let i = 0; i < EQ_N; i++) {
        const t2 = i / EQ_N;
        const bMat = new THREE.MeshPhongMaterial({
          color: new THREE.Color().setHSL(0.08+t2*.55, 1, .5),
          emissive: new THREE.Color().setHSL(0.08+t2*.55, 1, .22),
          emissiveIntensity: .7, shininess: 130
        });
        const bar = new THREE.Mesh(new THREE.BoxGeometry(.32, 1, .13), bMat);
        bar.position.set(-7.8+i*(15.6/EQ_N), -0.9, 3.72);
        bar.userData = { phase: Math.random()*Math.PI*2, freq: 1.4+Math.random()*3.5 };
        dScene.add(bar); eqBars.push(bar);
      }

      // Beams
      const beams = [];
      [{x:-9,c:0xFFD700},{x:-4.5,c:0x0055FF},{x:0,c:0xFF00CC},{x:4.5,c:0x0055FF},{x:9,c:0xFFD700}]
        .forEach((bd, i) => {
          const bm = new THREE.Mesh(new THREE.ConeGeometry(1.4, 16, 6, 1, true),
            new THREE.MeshBasicMaterial({ color: bd.c, transparent: true, opacity: .08, side: THREE.DoubleSide }));
          bm.position.set(bd.x, 7, -1.5);
          bm.userData = { phase: i*(Math.PI*2/5) };
          dScene.add(bm); beams.push(bm);
        });

      // Speakers
      function makeSpk(xPos, facing) {
        const sg = new THREE.Group();
        sg.add(new THREE.Mesh(new THREE.BoxGeometry(1.7, 3.8, 1.7), mDark));
        const wf = new THREE.Mesh(new THREE.CylinderGeometry(.62,.62,.2,32), mBlack);
        wf.rotation.z = Math.PI/2; wf.position.set(facing*.92, -.35, 0); sg.add(wf);
        const wfC = new THREE.Mesh(new THREE.ConeGeometry(.5,.38,32),
          new THREE.MeshPhongMaterial({ color: 0x141420, shininess: 40 }));
        wfC.rotation.z = facing>0 ? -Math.PI/2 : Math.PI/2;
        wfC.position.set(facing*.92, -.35, 0); sg.add(wfC);
        const tw = new THREE.Mesh(new THREE.CylinderGeometry(.19,.19,.15,16), mBlack);
        tw.rotation.z = Math.PI/2; tw.position.set(facing*.92, .9, 0); sg.add(tw);
        const sLed = new THREE.Mesh(new THREE.SphereGeometry(.09,8,8), mRed);
        sLed.position.set(facing*.78, 1.5, 0); sg.add(sLed);
        sg.position.set(xPos, .8, 0);
        return sg;
      }
      dScene.add(makeSpk(-10.5, 1));
      dScene.add(makeSpk(10.5, -1));

      // Drag orbit
      let isDragging = false, prevX = 0, camTheta = 0;
      const onMouseDown = e => { isDragging = true; prevX = e.clientX; };
      const onMouseUp = () => { isDragging = false; };
      const onMouseMove = e => {
        if (!isDragging) return;
        camTheta += (e.clientX - prevX) * .008;
        prevX = e.clientX;
      };
      const onTouchStart = e => { isDragging = true; prevX = e.touches[0].clientX; };
      const onTouchEnd = () => { isDragging = false; };
      const onTouchMove = e => {
        if (!isDragging) return;
        camTheta += (e.touches[0].clientX - prevX) * .008;
        prevX = e.touches[0].clientX;
      };
      canvas.addEventListener('mousedown', onMouseDown);
      window.addEventListener('mouseup', onMouseUp);
      window.addEventListener('mousemove', onMouseMove);
      canvas.addEventListener('touchstart', onTouchStart, { passive: true });
      window.addEventListener('touchend', onTouchEnd);
      window.addEventListener('touchmove', onTouchMove, { passive: true });

      const onResize = () => {
        const rect2 = wrap.getBoundingClientRect();
        const w = rect2.width || wrap.offsetWidth || window.innerWidth;
        const h = wrap.clientHeight || wrap.offsetHeight || 540;
        dR.setSize(w, h);
        dCam.aspect = w / h;
        dCam.updateProjectionMatrix();
      };
      window.addEventListener('resize', onResize);

      function djAnimate() {
        animId = requestAnimationFrame(djAnimate);
        const t = Date.now() * .001;
        tt1.platterGrp.rotation.y += .028;
        tt2.platterGrp.rotation.y -= .028;
        eqBars.forEach(b => {
          const h = .08+Math.abs(Math.sin(t*b.userData.freq+b.userData.phase))*3.5;
          b.scale.y = h; b.position.y = -.9+(h-1)*.5;
        });
        faders.forEach(f => { f.mesh.position.z = Math.sin(t*.85+f.phase)*.65; });
        dKnobs.forEach((k, i) => { k.rotation.y = t*(.25+(i%3)*.18); });
        cfSlider.position.x = Math.sin(t*.65)*1.3;
        beams.forEach(b => {
          b.rotation.z = Math.sin(t*.55+b.userData.phase)*.55;
          b.rotation.x = Math.sin(t*.38+b.userData.phase*1.3)*.38;
          b.material.opacity = .04+Math.abs(Math.sin(t*1.6+b.userData.phase))*.18;
        });
        ledStrip.material.emissiveIntensity = .5+Math.sin(t*7)*.4;
        goldL.position.x = Math.sin(t*.38)*7;
        blueL.intensity = 3+Math.sin(t*1.7)*1.2;
        cyanL.intensity = 3+Math.cos(t*1.7)*1.2;
        underL.color.setHSL((t*.08)%1, 1, .5);
        ledMs.forEach(ld => {
          const on = Math.sin(t*4+ld.lvl*.6) > .15-ld.lvl*.28;
          ld.mesh.material.emissiveIntensity = on ? .75+Math.random()*.2 : .04;
        });
        const py = 7.5+Math.sin(t*.22)*.8;
        dCam.position.x = Math.sin(camTheta)*17*.18+Math.sin(t*.07)*1.5;
        dCam.position.y = py;
        dCam.position.z = Math.cos(camTheta)*17*.18+17;
        if (!isDragging) camTheta *= .97;
        dCam.lookAt(0, .8, 0);
        dR.render(dScene, dCam);
      }
      djAnimate();

      return () => {
        cancelAnimationFrame(animId);
        canvas.removeEventListener('mousedown', onMouseDown);
        window.removeEventListener('mouseup', onMouseUp);
        window.removeEventListener('mousemove', onMouseMove);
        canvas.removeEventListener('touchstart', onTouchStart);
        window.removeEventListener('touchend', onTouchEnd);
        window.removeEventListener('touchmove', onTouchMove);
        window.removeEventListener('resize', onResize);
        dR.dispose();
      };
    } catch(e) { console.error('DJ scene:', e); }
  }, []);

  return <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />;
}

export default function DJStage() {
  return (
    <section className="dj-stage" id="dj-stage">
      <div className="dj-inner">
        <p className="section-tag">⚡ Live on Stage</p>
        <h2 className="section-title">The <span className="gold">DJ Booth</span></h2>
        <p className="tickets-subtitle">Drag to rotate · Watch the decks spin live</p>
      </div>
      <div className="dj-wrap">
        <DJCanvas />
        <div className="dj-label">Interactive 3D · Drag to Explore</div>
      </div>
    </section>
  );
}
