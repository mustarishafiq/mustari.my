import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// A cable-stayed bridge at night. Three towers (strategy, technology,
// execution) carry the span; the camera crosses it as the visitor scrolls.

const TOWERS = [0, -60, -120];
const DECK = 5;
const TOP = 44;
const HALF = 5;

type Key = { pos: [number, number, number]; look: [number, number, number] };
const WIDE: Key[] = [
  { pos: [-25, 8, 50], look: [-19, 19, -40] },
  { pos: [-15, 10, 27], look: [-11, 21, -30] },
  { pos: [15, 10, -33], look: [11, 21, -90] },
  { pos: [-15, 10, -93], look: [-11, 21, -150] },
  { pos: [24, 11, -158], look: [6, 40, -400] },
  { pos: [-112, 66, 92], look: [6, 6, -84] },
];
const TALL: Key[] = [
  { pos: [-20, 7, 62], look: [-5, 5, 0] },
  { pos: [-13, 12, 46], look: [-1, 9, 0] },
  { pos: [13, 12, -14], look: [1, 9, -60] },
  { pos: [-13, 12, -74], look: [-1, 9, -120] },
  { pos: [10.5, 11, -158], look: [4, 34, -400] },
  { pos: [-104, 78, 120], look: [0, 0, -70] },
];

// Small repeatable generator, so every visitor sees the same city.
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

function box(
  w: number, h: number, d: number, x: number, y: number, z: number,
  shade: (y: number) => THREE.Color, segments = 1,
) {
  const g = new THREE.BoxGeometry(w, h, d, 1, segments, 1).translate(x, y, z);
  const p = g.getAttribute("position");
  const c = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) shade(p.getY(i)).toArray(c, i * 3);
  g.setAttribute("color", new THREE.BufferAttribute(c, 3));
  g.deleteAttribute("uv");
  return g;
}

const COMMON = /* glsl */ `
  uniform float uTime; uniform float uMirror; varying float vDist; varying float vDepth;
  vec4 place(vec3 p) {
    vDepth = p.y;
    if (uMirror > 0.5) {
      p.x += sin(p.y * 1.7 + uTime * 1.6 + p.z * 0.15) * 0.05 * min(p.y, 9.0);
      p.y = -p.y;
    }
    vec4 v = modelViewMatrix * vec4(p, 1.0);
    vDist = -v.z;
    return projectionMatrix * v;
  }`;
const FOG = /* glsl */ `
  uniform vec3 uFog; uniform float uFogK; uniform float uMirror; varying float vDist; varying float vDepth;
  float haze() { return 1.0 - exp(-pow(vDist * uFogK, 1.5)); }
  float mirrorFade() { return uMirror > 0.5 ? 0.42 * exp(-vDepth * 0.035) : 1.0; }`;

export type BridgeScene = {
  /** 0 is the opening view, 1 to 3 the towers, 4 the city, 5 the view from above. */
  setProgress(p: number, jump?: boolean): void;
  setPointer(x: number, y: number): void;
  setPlaying(on: boolean): void;
  setVisible(on: boolean): void;
  dispose(): void;
};

export function createBridgeScene(canvas: HTMLCanvasElement, still: boolean): BridgeScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // colours below are already display values
  THREE.ColorManagement.enabled = false;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1500);
  const time = { value: 0 };
  const draw = { value: still ? 1 : 0 };
  const scale = { value: 1 };
  const rand = seeded(7);
  const hex = (s: string) => new THREE.Color().setStyle(s, THREE.LinearSRGBColorSpace);
  const horizon = hex("#1d4f9f");
  const deep = hex("#061129");

  const material = (
    vertexShader: string, fragmentShader: string,
    { mirror = 0, haze = 0.0062, ...extra }: { mirror?: number; haze?: number } & THREE.ShaderMaterialParameters = {},
  ) =>
    new THREE.ShaderMaterial({
      uniforms: { uTime: time, uDraw: draw, uScale: scale, uMirror: { value: mirror }, uFog: { value: horizon }, uFogK: { value: haze } },
      vertexShader: COMMON + vertexShader,
      fragmentShader: FOG + fragmentShader,
      ...extra,
    });

  // Sky
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(1200, 32, 24),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false,
      uniforms: { a: { value: horizon }, b: { value: deep } },
      vertexShader: "varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
      fragmentShader: `uniform vec3 a; uniform vec3 b; varying vec3 d;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
        void main(){ vec3 n = normalize(d); float y = max(n.y, 0.);
          float side = 0.55 + 0.45 * exp(-pow(n.x * 1.7, 2.));
          vec3 c = mix(a * side, b, 1. - exp(-y * 6.5));
          gl_FragColor = vec4(c + (h(gl_FragCoord.xy) - .5) / 200., 1.); }`,
    }),
  );
  sky.renderOrder = -5;
  scene.add(sky);

  // Water
  const water = new THREE.Mesh(
    new THREE.PlaneGeometry(2400, 2400).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({
      depthWrite: false,
      uniforms: { uTime: time, a: { value: horizon }, b: { value: deep } },
      vertexShader: "varying vec3 w; varying float d; void main(){ w = position; vec4 v = modelViewMatrix * vec4(position,1.); d = -v.z; gl_Position = projectionMatrix * v; }",
      fragmentShader: `uniform vec3 a; uniform vec3 b; uniform float uTime; varying vec3 w; varying float d;
        void main(){
          float r = sin(w.z * 1.1 + sin(w.x * .23 + uTime * .5) * 2. + uTime * .9) * sin(w.x * .31 - uTime * .35 + w.z * .17);
          float glint = pow(max(r, 0.), 5.) * exp(-d * .012);
          float f = 1. - exp(-pow(d * .0052, 1.6));
          float side = 0.55 + 0.45 * exp(-pow(w.x * .003, 2.));
          vec3 c = mix(b * 1.15, a * side * .8, f) + vec3(.16, .32, .62) * glint * .55;
          gl_FragColor = vec4(c, 1.); }`,
    }),
  );
  water.renderOrder = -4;
  scene.add(water);

  const addBoth = (make: (mirror: number) => THREE.Object3D) => {
    const reflection = make(1);
    reflection.renderOrder = -2;
    const real = make(0);
    for (const o of [reflection, real]) {
      o.frustumCulled = false;
      scene.add(o);
    }
  };

  // City on the far bank
  const city: THREE.BufferGeometry[] = [];
  const windows: number[] = [];
  const cityShade = () => hex("#0b2149");
  for (let i = 0; i < 120; i++) {
    const x = (rand() - 0.5) * 760;
    const centre = Math.exp(-Math.pow(x / 150, 2));
    const h = 8 + rand() * 26 + centre * rand() * 62;
    const w = 7 + rand() * 13;
    const z = -400 - rand() * 60;
    city.push(box(w, h, 10, x, h / 2, z, cityShade));
    for (let wy = 3; wy < h - 2; wy += 3.2)
      for (let wx = -w / 2 + 1.6; wx < w / 2 - 1; wx += 2.6)
        if (rand() < 0.34) windows.push(x + wx, wy, z + 5.4, 1.5 + rand() * 1.1, 0.35 + rand() * 0.65);
  }

  // Towers and deck
  const parts: THREE.BufferGeometry[] = [];
  const dim = hex("#173a72");
  const lit = hex("#e8f1ff");
  const towerShade = (y: number) => {
    const fromDeck = Math.exp(-Math.max(y - DECK, 0) / 15);
    const fromTop = Math.exp(-Math.max(TOP - y, 0) / 7);
    return dim.clone().lerp(lit, Math.min(1, (y < DECK ? 0.12 : fromDeck * 0.85) + fromTop * 0.7));
  };
  for (const z of TOWERS) {
    for (const s of [-1, 1]) parts.push(box(1.3, TOP, 2.1, s * (HALF + 0.9), TOP / 2, z, towerShade, 26));
    parts.push(box(HALF * 2 + 1.8, 1.3, 1.5, 0, TOP - 8, z, towerShade));
    parts.push(box(HALF * 2 + 1.8, 1.1, 1.5, 0, TOP - 1.2, z, towerShade));
    parts.push(box(HALF * 2 + 1.8, 1.6, 2, 0, DECK - 1.4, z, () => dim));
  }
  parts.push(box(HALF * 2, 0.6, 560, 0, DECK - 0.35, -140, () => hex("#0e2650")));
  for (const s of [-1, 1]) parts.push(box(0.16, 0.2, 560, s * HALF, DECK + 0.05, -140, () => hex("#9cc6ff")));

  const solidVertex = `attribute vec3 color; varying vec3 vColor;
    void main(){ vColor = color * (0.62 + 0.38 * abs(normal.x) + 0.12 * normal.y); gl_Position = place(position); }`;
  const solidFragment = `varying vec3 vColor;
    void main(){ gl_FragColor = vec4(mix(vColor, uFog * .8, haze()), mirrorFade()); }`;
  const solid = (geo: THREE.BufferGeometry, fog: number) =>
    addBoth((mirror) =>
      new THREE.Mesh(geo, material(solidVertex, solidFragment, { mirror, haze: fog, side: THREE.DoubleSide, transparent: mirror === 1 })),
    );
  solid(mergeGeometries(city)!, 0.0009);
  solid(mergeGeometries(parts)!, 0.0062);

  // Cables, with light running down them into the deck
  const line: number[] = [];
  const along: number[] = [];
  const seed: number[] = [];
  for (const z of TOWERS)
    for (const x of [-HALF, HALF])
      for (const dir of [-1, 1])
        for (let i = 1; i <= 11; i++) {
          line.push(x * 1.12, TOP - 2 - (11 - i) * 1.5, z, x, DECK, z + dir * i * 2.55);
          along.push(0, 1);
          const r = rand();
          seed.push(r, r);
        }
  const cableGeo = new THREE.BufferGeometry();
  cableGeo.setAttribute("position", new THREE.Float32BufferAttribute(line, 3));
  cableGeo.setAttribute("aAlong", new THREE.Float32BufferAttribute(along, 1));
  cableGeo.setAttribute("aSeed", new THREE.Float32BufferAttribute(seed, 1));
  addBoth((mirror) =>
    new THREE.LineSegments(cableGeo, material(
      `attribute float aAlong; attribute float aSeed; varying float vAlong; varying float vSeed;
       void main(){ vAlong = aAlong; vSeed = aSeed; gl_Position = place(position); }`,
      `uniform float uTime; uniform float uDraw; varying float vAlong; varying float vSeed;
       void main(){
         if (vAlong > uDraw * 1.6 - vSeed * .6) discard;
         float head = fract(uTime * .11 + vSeed * 7.);
         float pulse = exp(-pow((vAlong - head * 1.3) * 16., 2.));
         vec3 c = mix(vec3(.45, .66, .98), vec3(1.), pulse);
         gl_FragColor = vec4(c, (.5 + pulse) * (1. - haze()) * mirrorFade()); }`,
      { mirror, transparent: true, depthWrite: false },
    )),
  );

  // Lamps, beacons and city windows: soft round points
  const lamps: number[] = [];
  for (let z = 100; z > -400; z -= 7.65) for (const s of [-1, 1]) lamps.push(s * HALF, DECK + 0.5, z, 2.1, 0.85);
  for (const z of TOWERS)
    for (const s of [-1, 1]) lamps.push(s * (HALF + 0.9), TOP + 0.4, z, 7, 1, s * (HALF + 0.9), DECK + 1, z + 1.3, 8, 0.55);
  const points = (data: number[], fog: number) => {
    const g = new THREE.BufferGeometry();
    const b = new THREE.InterleavedBuffer(new Float32Array(data), 5);
    g.setAttribute("position", new THREE.InterleavedBufferAttribute(b, 3, 0));
    g.setAttribute("aSize", new THREE.InterleavedBufferAttribute(b, 1, 3));
    g.setAttribute("aGlow", new THREE.InterleavedBufferAttribute(b, 1, 4));
    addBoth((mirror) =>
      new THREE.Points(g, material(
        `attribute float aSize; attribute float aGlow; varying float vGlow; uniform float uScale;
         void main(){ vGlow = aGlow; gl_Position = place(position); gl_PointSize = clamp(aSize * uScale / vDist, 1.2, 150.); }`,
        `varying float vGlow;
         void main(){ float r = length(gl_PointCoord - .5) * 2.; float a = exp(-r * r * 7.) + .35 * exp(-r * r * 40.);
           gl_FragColor = vec4(vec3(.72, .86, 1.), a * vGlow * (1. - haze()) * mirrorFade() * (1. - smoothstep(.8, 1., r))); }`,
        { mirror, haze: fog, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending },
      )),
    );
  };
  points(windows, 0.0009);
  points(lamps, 0.0045);

  // Traffic: streaks of light crossing in both directions
  const COUNT = 130;
  const quad = new THREE.InstancedBufferGeometry();
  quad.setAttribute("position", new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 0, 1, -0.5, 0, 1], 3));
  quad.setIndex([0, 1, 2, 0, 2, 3]);
  const run = new Float32Array(COUNT * 4);
  for (let i = 0; i < COUNT; i++) {
    const dir = i % 2 ? 1 : -1;
    run.set([dir * (1.1 + Math.floor(rand() * 3) * 1.25), rand() * 440, dir * (16 + rand() * 22), 5 + rand() * 10], i * 4);
  }
  quad.setAttribute("aRun", new THREE.InstancedBufferAttribute(run, 4));
  quad.instanceCount = COUNT;
  const traffic = new THREE.Mesh(quad, material(
    `attribute vec4 aRun; varying float vTail; varying float vSide; varying float vDir;
     void main(){ vTail = position.z; vSide = position.x * 2.; vDir = sign(aRun.z);
       float head = mod(aRun.y + aRun.z * uTime, 440.) - 340.;
       gl_Position = place(vec3(aRun.x + position.x * .5, ${DECK}.3, head - vDir * position.z * aRun.w)); }`,
    `varying float vTail; varying float vSide; varying float vDir;
     void main(){ float a = pow(1. - vTail, 2.2) * (1. - vSide * vSide);
       vec3 c = vDir > 0. ? vec3(1.) : vec3(.36, .64, 1.);
       gl_FragColor = vec4(c, a * 1.25 * (1. - haze())); }`,
    { haze: 0.0045, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide },
  ));
  traffic.frustumCulled = false;
  scene.add(traffic);

  // Camera
  let keys = WIDE;
  let detail = 1;
  let target = 0;
  let current = 0;
  let pointerX = 0, pointerY = 0, easeX = 0, easeY = 0;
  const a = new THREE.Vector3(), b = new THREE.Vector3(), look = new THREE.Vector3();
  function aim() {
    const i = Math.min(Math.floor(current), keys.length - 2);
    const f = Math.min(Math.max(current - i, 0), 1);
    const t = f * f * (3 - 2 * f);
    a.fromArray(keys[i].pos).lerp(b.fromArray(keys[i + 1].pos), t);
    look.fromArray(keys[i].look).lerp(b.fromArray(keys[i + 1].look), t);
    const settle = still ? 0 : Math.pow(1 - Math.min(time.value / 3.2, 1), 3);
    camera.position.set(a.x + easeX * 1.6 - settle * 6, a.y - easeY * 0.8 + settle * 10, a.z + settle * 26);
    camera.lookAt(look);
  }
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, w < 1024 ? 1.5 : 1.75) * detail);
    renderer.setSize(w, h, false);
    const tall = w / h < 1;
    keys = tall ? TALL : WIDE;
    camera.fov = tall ? 62 : 50;
    camera.aspect = w / h;
    // On phones the bridge sits in the upper part, above the text.
    if (tall) camera.setViewOffset(w, h, 0, h * 0.14, w, h);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    scale.value = renderer.domElement.height * 0.9;
    render();
  }
  function render() {
    aim();
    renderer.render(scene, camera);
  }

  // Slow device: draw fewer pixels rather than dropping frames.
  let slow = 0, counted = 0;
  function pace(ms: number) {
    if (detail < 0.65 || ms > 250) return;
    slow += ms;
    if (++counted < 45) return;
    if (slow / counted > 26) { detail -= 0.2; resize(); }
    slow = counted = 0;
  }

  let raf = 0, last = 0, playing = !still, visible = true;
  function frame(now: number) {
    raf = 0;
    const dt = Math.min((now - last) / 1000, 0.05);
    pace(now - last);
    last = now;
    if (playing) time.value += dt;
    if (!still) draw.value = Math.min(1, time.value / 2.6);
    const k = 1 - Math.exp(-dt * 6);
    current += (target - current) * k;
    easeX += (pointerX - easeX) * k * 0.5;
    easeY += (pointerY - easeY) * k * 0.5;
    render();
    if (visible && (playing || Math.abs(target - current) > 0.0005)) wake();
  }
  function wake() {
    if (raf || !visible) return;
    if (!last || performance.now() - last > 200) last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  if (still) time.value = 6;
  const watcher = new ResizeObserver(resize);
  watcher.observe(canvas);
  resize();
  wake();

  return {
    setProgress(p, jump) {
      target = Math.min(Math.max(p, 0), keys.length - 1);
      if (still) target = Math.round(target);
      if (still || jump) current = target;
      if (still && visible) render();
      else wake();
    },
    setPointer(x, y) { pointerX = x; pointerY = y; },
    setPlaying(on) { playing = on && !still; wake(); },
    setVisible(on) { visible = on; if (on) wake(); },
    dispose() {
      cancelAnimationFrame(raf);
      watcher.disconnect();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        (m.material as THREE.Material | undefined)?.dispose();
      });
      renderer.dispose();
    },
  };
}
