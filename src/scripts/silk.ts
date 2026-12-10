// The red silk ribbon behind the hero (the same silk as the LinkedIn banner), in Three.js.
// Pauses when off screen, follows the pointer gently, and renders a single still frame for reduced motion.
import {
  Color,
  DoubleSide,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
} from 'three';
import gsap from 'gsap';

const vertex = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  varying vec2 vUv;
  varying vec3 vPos;
  void main() {
    vUv = uv;
    vec3 p = position;
    float x = p.x;
    float t = uTime;
    float ang = sin(x * 0.32 + t * 0.35) * 1.35 + x * 0.12;
    float c = cos(ang);
    float s = sin(ang);
    vec3 q = vec3(p.x, p.y * c, p.y * s);
    q.y += sin(x * 0.42 + t * 0.55) * 1.05 + sin(x * 0.9 - t * 0.3) * 0.32;
    q.z += cos(x * 0.37 + t * 0.45) * 1.25;
    float d = x / 8.0 - uPointer.x;
    q.y += exp(-d * d * 8.0) * uPointer.y * 0.9;
    vPos = q;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.0);
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uA;
  uniform vec3 uB;
  uniform vec3 uDeep;
  uniform float uOpacity;
  varying vec2 vUv;
  varying vec3 vPos;
  void main() {
    vec3 n = normalize(cross(dFdx(vPos), dFdy(vPos)));
    vec3 l = normalize(vec3(-0.4, 0.7, 0.6));
    float diff = abs(dot(n, l));
    vec3 h = normalize(l + vec3(0.0, 0.0, 1.0));
    float spec = pow(abs(dot(n, h)), 36.0);
    vec3 base = mix(uA, uB, smoothstep(0.1, 0.95, vUv.x));
    base = mix(uDeep, base, 0.35 + 0.65 * diff);
    vec3 col = base + spec * 0.28;
    float edge = smoothstep(0.0, 0.08, vUv.y) * smoothstep(1.0, 0.92, vUv.y);
    float ends = smoothstep(0.0, 0.1, vUv.x) * smoothstep(1.0, 0.88, vUv.x);
    gl_FragColor = vec4(col, uOpacity * edge * ends);
  }
`;

function cssColor(name: string): Color {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return new Color(value || '#dc2e40');
}

export function initSilk(canvas: HTMLCanvasElement) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));

  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 13);

  const small = window.innerWidth < 768;
  const geometry = new PlaneGeometry(17, 1.7, small ? 220 : 420, small ? 12 : 24);
  const uniforms = {
    uTime: { value: 0 },
    uPointer: { value: new Vector2(0, 0) },
    uA: { value: cssColor('--crimson') },
    uB: { value: cssColor('--coral') },
    uDeep: { value: cssColor('--wine') },
    uOpacity: { value: 0.92 },
  };
  const material = new ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms, side: DoubleSide, transparent: true, depthWrite: false });
  const ribbon = new Mesh(geometry, material);
  scene.add(ribbon);

  const layout = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const portrait = w / h < 1;
    ribbon.rotation.z = portrait ? -0.5 : 0.16;
    ribbon.position.set(portrait ? 0.4 : 2.2, portrait ? -2.6 : -3.05, 0);
    ribbon.scale.setScalar(portrait ? 0.62 : 1);
  };
  layout();
  new ResizeObserver(layout).observe(canvas);

  // Pointer: a soft lift of the ribbon near the cursor (desktop only).
  const target = new Vector2(0, 0);
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      target.set((e.clientX / window.innerWidth) * 2 - 1, 1 - e.clientY / window.innerHeight);
    },
    { passive: true },
  );

  window.addEventListener('jp:theme', () => {
    uniforms.uA.value = cssColor('--crimson');
    uniforms.uB.value = cssColor('--coral');
    uniforms.uDeep.value = cssColor('--wine');
    if (reduce) renderer.render(scene, camera);
  });

  let visible = true;
  let frame = 0;
  let last = performance.now();
  const tick = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    uniforms.uTime.value += dt;
    uniforms.uPointer.value.lerp(target, 0.04);
    renderer.render(scene, camera);
    if (visible) frame = requestAnimationFrame(tick);
  };

  if (reduce) {
    uniforms.uTime.value = 2.4;
    renderer.render(scene, camera);
  } else {
    let inView = true;
    const sync = () => {
      const next = inView && document.visibilityState === 'visible';
      if (next === visible) return;
      visible = next;
      cancelAnimationFrame(frame);
      if (visible) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    visible = false;
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    }).observe(canvas);
    document.addEventListener('visibilitychange', sync);
  }

  gsap.to(canvas, { opacity: 1, duration: reduce ? 0 : 1.6, ease: 'power2.out' });
}
