import * as THREE from "three";
import { gsap } from "gsap";
import type { GlApi, Runtime } from "../core/runtime";
import { lerp } from "../core/math";
import { BG_FRAG, POST_FRAG, ROCK_FRAG, ROCK_VERT } from "./shaders";

/**
 * The 3D scene: nebula background, displaced asteroid, glow, asteroid belt, debris, fly-through stars
 * and a post-processing pass (chromatic aberration, zoom blur, glow, vignette, grain).
 * Reads rt.scene every frame; never touches the DOM except its own canvas.
 */
export function createScene(rt: Runtime, canvas: HTMLCanvasElement): GlApi {
  const { env, mouse, scene: S } = rt;
  const isMobile = env.isMobile();
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
  const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.6);
  renderer.setPixelRatio(dpr);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.setClearColor(0x04050a, 1);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, window.innerWidth / window.innerHeight, 0.1, 200);
  camera.position.set(0, 0, 7);
  const target = new THREE.WebGLRenderTarget(window.innerWidth * dpr, window.innerHeight * dpr);
  const disposables: { dispose: () => void }[] = [renderer, target];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  // Deterministic random so the asteroid has the same shape on every visit.
  let seed = 7;
  const rnd = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  /* Nebula background (full-screen quad drawn first) */
  const bgUniforms = {
    uTime: { value: 0 },
    uHeat: { value: 0 },
    uScroll: { value: 0 },
    uRes: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
    uMouse: { value: new THREE.Vector2() },
  };
  const background = new THREE.Mesh(
    track(new THREE.PlaneGeometry(2, 2)),
    track(
      new THREE.ShaderMaterial({
        vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.9999,1.0); }",
        fragmentShader: BG_FRAG,
        uniforms: bgUniforms,
        depthWrite: false,
        depthTest: false,
      }),
    ),
  );
  background.frustumCulled = false;
  background.renderOrder = -10;
  scene.add(background);

  /* Asteroid */
  const craters = Array.from({ length: 14 }, (_, i) => {
    const v = new THREE.Vector3(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1).normalize();
    return new THREE.Vector4(v.x, v.y, v.z, 0.1 + rnd() * 0.3 * (i < 3 ? 1.6 : 1));
  });
  const group = new THREE.Group();
  scene.add(group);
  const rockUniforms = {
    uTime: { value: 0 },
    uHeat: { value: 0 },
    uHue: { value: 0 },
    uCraters: { value: craters },
    uMouseDir: { value: new THREE.Vector3(0, 0, 1) },
    uMouseAmt: { value: 0 },
    uPulse: { value: 1 },
    uPulseDir: { value: new THREE.Vector3(0, 0, 1) },
  };
  const rock = new THREE.Mesh(
    track(new THREE.IcosahedronGeometry(1, isMobile ? 40 : 72)),
    track(
      new THREE.ShaderMaterial({
        vertexShader: ROCK_VERT,
        fragmentShader: ROCK_FRAG,
        uniforms: rockUniforms,
      }),
    ),
  );
  rock.rotation.set(0.4, -0.6, 0.1);
  group.add(rock);

  /* Glow billboard behind the asteroid */
  const glowUniforms = { uHeat: { value: 0 }, uGlow: { value: 1 } };
  const glow = new THREE.Mesh(
    track(new THREE.PlaneGeometry(1, 1)),
    track(
      new THREE.ShaderMaterial({
        vertexShader:
          "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
        fragmentShader: `uniform float uHeat; uniform float uGlow; varying vec2 vUv;
          void main(){ float d=length(vUv-0.5)*2.0; float a=pow(max(1.0-d,0.0),2.6);
            vec3 c=mix(vec3(0.25,0.7,1.0),vec3(1.0,0.35,0.1),uHeat); gl_FragColor=vec4(c*a*0.55*uGlow,1.0); }`,
        uniforms: glowUniforms,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    ),
  );
  glow.scale.setScalar(6.5);
  group.add(glow);

  /* Asteroid belt */
  const beltCount = isMobile ? 3500 : 8000;
  const beltPositions = new Float32Array(beltCount * 3);
  const beltSizes = new Float32Array(beltCount);
  const beltRandom = new Float32Array(beltCount);
  for (let i = 0; i < beltCount; i++) {
    const r = 2.1 + Math.pow(rnd(), 1.6) * 3.2;
    const a = rnd() * Math.PI * 2;
    const y = (rnd() + rnd() + rnd() - 1.5) * 0.22 * (r - 1.4);
    beltPositions.set([Math.cos(a) * r, y, Math.sin(a) * r], i * 3);
    beltSizes[i] = 0.4 + Math.pow(rnd(), 3) * 2.6;
    beltRandom[i] = rnd();
  }
  const beltGeometry = track(new THREE.BufferGeometry());
  beltGeometry.setAttribute("position", new THREE.BufferAttribute(beltPositions, 3));
  beltGeometry.setAttribute("aSize", new THREE.BufferAttribute(beltSizes, 1));
  beltGeometry.setAttribute("aRand", new THREE.BufferAttribute(beltRandom, 1));
  const pointUniforms = { uTime: { value: 0 }, uPixel: { value: dpr }, uHeat: { value: 0 } };
  const belt = new THREE.Points(
    beltGeometry,
    track(
      new THREE.ShaderMaterial({
        vertexShader: `attribute float aSize; attribute float aRand; uniform float uTime; uniform float uPixel;
          varying float vA; varying float vR;
          void main(){ vec4 mv=modelViewMatrix*vec4(position,1.0); gl_PointSize=aSize*uPixel*(16.0/-mv.z);
            vA=0.55+0.45*sin(uTime*1.3+aRand*60.0); vR=aRand; gl_Position=projectionMatrix*mv; }`,
        fragmentShader: `uniform float uHeat; varying float vA; varying float vR;
          void main(){ float d=length(gl_PointCoord-0.5); float a=smoothstep(0.5,0.0,d); a*=a;
            vec3 c=mix(vec3(0.5,0.85,1.0),vec3(0.95,0.97,1.0),vR);
            c=mix(c,vec3(1.0,0.5,0.22),uHeat*step(0.55,vR));
            gl_FragColor=vec4(c*a*vA*0.85,1.0); }`,
        uniforms: pointUniforms,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    ),
  );
  const beltWrap = new THREE.Group();
  beltWrap.rotation.set(1.18, 0, 0.32);
  beltWrap.add(belt);
  group.add(beltWrap);

  /* Debris (instanced low-poly rocks) */
  const debrisCount = isMobile ? 28 : 64;
  const debrisGeometry = track(new THREE.IcosahedronGeometry(1, 1));
  const dp = debrisGeometry.attributes.position;
  for (let i = 0; i < dp.count; i++) {
    dp.setXYZ(
      i,
      dp.getX(i) * (0.75 + rnd() * 0.5),
      dp.getY(i) * (0.65 + rnd() * 0.5),
      dp.getZ(i) * (0.75 + rnd() * 0.5),
    );
  }
  debrisGeometry.computeVertexNormals();
  const debris = new THREE.InstancedMesh(
    debrisGeometry,
    track(
      new THREE.MeshStandardMaterial({ color: 0x2c313b, roughness: 0.9, metalness: 0.25, flatShading: true }),
    ),
    debrisCount,
  );
  const debrisData = Array.from({ length: debrisCount }, () => ({
    r: 2.3 + rnd() * 3.2,
    a: rnd() * Math.PI * 2,
    speed: (0.05 + rnd() * 0.12) * (rnd() < 0.5 ? 1 : 0.8),
    y: (rnd() - 0.5) * 0.7,
    size: 0.018 + Math.pow(rnd(), 2.6) * 0.085,
    rx: rnd() * 6,
    ry: rnd() * 6,
    spin: 0.3 + rnd(),
  }));
  beltWrap.add(debris);
  const dummy = new THREE.Object3D();
  // Physically based light units (three r155+): intensities scaled by PI, no distance decay.
  scene.add(new THREE.AmbientLight(0x2a3b55, 0.9 * Math.PI));
  const keyLight = new THREE.DirectionalLight(0xfff1e6, 2.2 * Math.PI);
  keyLight.position.set(-4, 5, 5);
  scene.add(keyLight);
  const emberLight = new THREE.PointLight(0xff6a3d, 0, 12, 0);
  group.add(emberLight);
  const ionLight = new THREE.PointLight(0x7fe6ff, 1.2 * Math.PI, 14, 0);
  ionLight.position.set(3, -2, -3);
  group.add(ionLight);

  /* Fly-through star field */
  const starCount = isMobile ? 1200 : 2600;
  const DEPTH = 64;
  const starPositions = new Float32Array(starCount * 3);
  const starRandom = new Float32Array(starCount);
  for (let i = 0; i < starCount; i++) {
    let x = (rnd() * 2 - 1) * 30;
    const y = (rnd() * 2 - 1) * 18;
    if (Math.abs(x) < 1.2 && Math.abs(y) < 1.2) x += 3;
    starPositions.set([x, y, rnd() * DEPTH], i * 3);
    starRandom[i] = rnd();
  }
  const starGeometry = track(new THREE.BufferGeometry());
  starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
  starGeometry.setAttribute("aRand", new THREE.BufferAttribute(starRandom, 1));
  const starUniforms = { uTravel: { value: 0 }, uPixel: { value: dpr }, uStretch: { value: 0 } };
  const far = (DEPTH - 6).toFixed(1);
  const stars = new THREE.Points(
    starGeometry,
    track(
      new THREE.ShaderMaterial({
        vertexShader: `attribute float aRand; uniform float uTravel; uniform float uPixel; uniform float uStretch; varying float vA;
          void main(){ vec3 p=position; p.z=mod(p.z+uTravel*(0.6+aRand*0.8),${DEPTH.toFixed(1)})-${far};
            vec4 mv=modelViewMatrix*vec4(p,1.0); float z=-mv.z;
            gl_PointSize=clamp((0.8+aRand*1.6)*uPixel*(22.0/z)*(1.0+uStretch*1.5),0.0,14.0*uPixel);
            vA=smoothstep(${far},${(DEPTH - 24).toFixed(1)},z)*smoothstep(0.5,4.0,z);
            gl_Position=projectionMatrix*mv; }`,
        fragmentShader: `varying float vA; void main(){ float d=length(gl_PointCoord-0.5); float a=smoothstep(0.5,0.0,d);
          gl_FragColor=vec4(vec3(0.75,0.9,1.0)*a*a*vA,1.0); }`,
        uniforms: starUniforms,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    ),
  );
  stars.frustumCulled = false;
  scene.add(stars);

  /* Post-processing */
  const postUniforms = {
    tScene: { value: target.texture },
    uRes: { value: new THREE.Vector2(window.innerWidth * dpr, window.innerHeight * dpr) },
    uTime: { value: 0 },
    uVel: { value: 0 },
    uWarp: { value: 0 },
    uFlash: { value: 0 },
  };
  const postScene = new THREE.Scene();
  const postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const postQuad = new THREE.Mesh(
    track(new THREE.PlaneGeometry(2, 2)),
    track(
      new THREE.ShaderMaterial({
        vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.0,1.0); }",
        fragmentShader: POST_FRAG,
        uniforms: postUniforms,
        depthWrite: false,
        depthTest: false,
      }),
    ),
  );
  postQuad.frustumCulled = false;
  postScene.add(postQuad);

  /* Pointer → asteroid surface */
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const sphere = new THREE.Sphere();
  const hit = new THREE.Vector3();
  let hovering = false;
  let mouseAmount = 0;
  let shake = 0;

  function probe(): boolean {
    ndc.set((mouse.px / window.innerWidth) * 2 - 1, -(mouse.py / window.innerHeight) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    group.getWorldPosition(sphere.center);
    sphere.radius = 1.12 * S.scale;
    hovering = raycaster.ray.intersectSphere(sphere, hit) !== null;
    if (hovering) {
      const local = rock.worldToLocal(hit.clone()).normalize();
      rockUniforms.uMouseDir.value.lerp(local, 0.35).normalize();
    }
    return hovering;
  }

  function impact(): void {
    rockUniforms.uPulseDir.value.copy(rockUniforms.uMouseDir.value);
    gsap.fromTo(rockUniforms.uPulse, { value: 0 }, { value: 1, duration: 1.8, ease: "power2.out" });
    gsap.fromTo(postUniforms.uFlash, { value: 1 }, { value: 0, duration: 1.2, ease: "power3.out" });
    shake = 1;
    rt.sound.thump();
  }

  function resize(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    target.setSize(w * dpr, h * dpr);
    bgUniforms.uRes.value.set(w, h);
    postUniforms.uRes.value.set(w * dpr, h * dpr);
  }

  let time = 0;
  let travel = 0;
  function render(dt: number): void {
    time += dt;
    const reduce = env.reducedMotion;
    const velocity = Math.min(Math.abs(rt.scroll.velocity), 2.5);

    rockUniforms.uTime.value = time;
    rockUniforms.uHeat.value = S.heat;
    rockUniforms.uHue.value = S.hue;
    mouseAmount = lerp(mouseAmount, hovering ? 1 : 0, 0.08);
    rockUniforms.uMouseAmt.value = mouseAmount;
    glowUniforms.uHeat.value = S.heat;
    glowUniforms.uGlow.value = S.glow * (1 + mouseAmount * 0.25 + postUniforms.uFlash.value * 0.8);
    pointUniforms.uTime.value = time;
    pointUniforms.uHeat.value = S.heat;
    bgUniforms.uTime.value = time;
    bgUniforms.uHeat.value = S.heat * 0.85;
    bgUniforms.uScroll.value = (window.scrollY / window.innerHeight) * 0.12;
    bgUniforms.uMouse.value.set(mouse.sx, mouse.sy);

    group.position.set(S.rx, S.ry + Math.sin(time * 0.55) * 0.07, S.rz);
    group.scale.setScalar(S.scale);
    group.rotation.x = lerp(group.rotation.x, -mouse.sy * 0.22, 0.05);
    group.rotation.z = lerp(group.rotation.z, mouse.sx * 0.12, 0.05);
    rock.rotation.y += dt * (reduce ? 0.03 : 0.11) + rt.scroll.velocity * dt * 0.9;
    rock.rotation.x += dt * 0.025;
    beltWrap.rotation.y += dt * (0.035 + S.warp * 0.09 + velocity * 0.05);

    for (let i = 0; i < debrisCount; i++) {
      const d = debrisData[i];
      d.a += dt * d.speed * (1 + S.warp * 1.5 + velocity);
      dummy.position.set(Math.cos(d.a) * d.r, d.y, Math.sin(d.a) * d.r);
      dummy.rotation.set(d.rx + time * d.spin, d.ry + time * d.spin * 0.7, 0);
      dummy.scale.setScalar(d.size);
      dummy.updateMatrix();
      debris.setMatrixAt(i, dummy.matrix);
    }
    debris.instanceMatrix.needsUpdate = true;
    emberLight.intensity = S.heat * 3.2 * Math.PI;

    travel += dt * (reduce ? 0.4 : 0.9 + S.warp * 16 + velocity * 9);
    starUniforms.uTravel.value = travel;
    starUniforms.uStretch.value = S.warp + velocity * 0.3;

    shake *= 0.9;
    camera.position.x = lerp(camera.position.x, mouse.sx * 0.35, 0.05) + (Math.random() - 0.5) * shake * 0.12;
    camera.position.y = lerp(camera.position.y, mouse.sy * 0.22, 0.05) + (Math.random() - 0.5) * shake * 0.12;
    camera.lookAt(0, 0, -2);
    glow.quaternion.copy(camera.quaternion);

    postUniforms.uTime.value = time;
    postUniforms.uVel.value = reduce ? 0 : velocity / 2.5;
    postUniforms.uWarp.value = reduce ? 0 : S.warp;
    renderer.setRenderTarget(target);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    renderer.render(postScene, postCamera);
  }

  function dispose(): void {
    gsap.killTweensOf([rockUniforms.uPulse, postUniforms.uFlash]);
    debris.dispose();
    disposables.forEach((item) => item.dispose());
  }

  return { render, resize, probe, impact, dispose };
}
