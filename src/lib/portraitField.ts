import {
  NormalBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";

/**
 * The hero portrait: a stipple of ~16k points that condenses out of a labelled
 * "embedding space" into a face, reacts to the cursor, and dissolves back into
 * clusters as the visitor scrolls away.
 */

const vertex = /* glsl */ `
attribute vec3 aTarget;
attribute vec3 aStart;
attribute vec3 aColor;
attribute float aAlpha;
attribute float aBright;
attribute float aSeed;
attribute float aDelay;
uniform float uProgress;
uniform float uTime;
uniform float uScatter;
uniform float uPixelRatio;
uniform float uCell;
uniform float uScale;
uniform vec2 uMouse;
uniform float uMouseActive;
uniform float uFade;
varying vec3 vColor;
varying float vHot;
varying float vAlpha;
varying float vE;

mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float ease(float t) { return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0; }

void main() {
  float t = clamp((uProgress - aDelay * 0.5) / 0.5, 0.0, 1.0);
  float e = ease(t);

  vec3 s = aStart;
  s.xz = rot(uTime * 0.05) * s.xz;
  s += 0.035 * vec3(sin(uTime * 0.7 + aSeed * 6.283), cos(uTime * 0.6 + aSeed * 12.0), sin(uTime * 0.5 + aSeed * 3.0));

  vec3 p = aTarget * vec3(uScale, uScale, 1.0);

  vec3 pos = mix(s, p, e);
  pos.z += sin(e * 3.14159) * (aSeed - 0.5) * 0.7;

  float sc = uScatter * uScatter * (0.55 + 0.45 * aSeed);
  pos = mix(pos, s * 1.15 + vec3(0.0, uScatter * 0.25, 0.0), sc);

  vec2 d = pos.xy - uMouse;
  float f = exp(-dot(d, d) / 0.012) * uMouseActive * e * (1.0 - uScatter);
  pos.xy += normalize(d + 1e-5) * f * 0.03;
  pos.z += f * 0.1;
  vHot = f;

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;
  // halftone: brighter pixels draw slightly larger dots
  float settled = uCell * (0.84 + 0.36 * aBright);
  float flying = max(2.2, uCell * 0.75);
  gl_PointSize = mix(flying, settled, e) * uPixelRatio * (3.4 / -mv.z);

  float sct = clamp(uScatter * 1.4, 0.0, 1.0);
  vColor = mix(vec3(0.86 + 0.1 * aBright), min(aColor * 1.12, vec3(1.0)), e * (1.0 - sct));
  vAlpha = mix(0.55 * (0.4 + 0.6 * aBright), aAlpha, e) * (1.0 - uScatter * 0.4) * uFade;
  vE = e;
}
`;

const fragment = /* glsl */ `
precision highp float;
uniform vec3 uAccent;
varying vec3 vColor;
varying float vHot;
varying float vAlpha;
varying float vE;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float a = smoothstep(0.5, 0.36, d);
  vec3 col = mix(vColor, uAccent, clamp(vHot * 0.8, 0.0, 0.7));
  gl_FragColor = vec4(col, a * vAlpha);
}
`;

function rand(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type FieldOptions = {
  labels: string[];
  labelEls: HTMLElement[];
  /** The real photo: fades in once the particles settle, out again as they disperse. */
  photoEl?: HTMLElement | null;
  reduced: boolean;
  accent: string;
};

export class PortraitField {
  private renderer: WebGLRenderer;
  private scene = new Scene();
  private camera = new PerspectiveCamera(34, 1, 0.1, 50);
  private group = new Group();
  private material: ShaderMaterial;
  private points?: Points;
  private centers: Vector3[] = [];
  private raf = 0;
  private running = false;
  private visible = true;
  private progress = 0;
  private assembleFrom = -1;
  private scatter = 0;
  private scatterTarget = 0;
  private mouseNdc = new Vector2(0, 0);
  private mouseTarget = new Vector2(10, 10);
  private mouseWorld = new Vector2(10, 10);
  private mouseActive = 0;
  private mouseActiveTarget = 0;
  private tilt = new Vector2();
  private clockStart = performance.now();
  private io: IntersectionObserver;
  private ro: ResizeObserver;
  private width = 1;
  private grid = 210;
  private height = 1;

  constructor(private container: HTMLElement, private opts: FieldOptions) {
    this.renderer = new WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.setClearColor(0x000000, 0);
    container.appendChild(this.renderer.domElement);
    this.renderer.domElement.setAttribute("aria-hidden", "true");

    this.camera.position.set(0, 0, 3.4);
    this.scene.add(this.group);

    this.material = new ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      transparent: true,
      depthWrite: false,
      blending: NormalBlending,
      uniforms: {
        uProgress: { value: 0 },
        uTime: { value: 0 },
        uScatter: { value: 0 },
        uPixelRatio: { value: this.renderer.getPixelRatio() },
        uCell: { value: 3 },
        uScale: { value: 1 },
        uMouse: { value: new Vector2(10, 10) },
        uMouseActive: { value: 0 },
        uFade: { value: 1 },
        uAccent: { value: new Color(opts.accent) },
      },
    });

    this.io = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting;
      if (this.visible) this.loop();
    });
    this.io.observe(container);
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(container);
    this.resize();

    container.addEventListener("pointermove", this.onMove);
    container.addEventListener("pointerleave", this.onLeave);
    document.addEventListener("visibilitychange", this.onVisibility);
  }

  async load(url: string) {
    const img = new Image();
    img.decoding = "async";
    img.src = url;
    await img.decode();
    const G = img.naturalWidth;
    const cv = document.createElement("canvas");
    cv.width = G;
    cv.height = img.naturalHeight;
    const ctx = cv.getContext("2d", { willReadFrequently: true })!;
    ctx.drawImage(img, 0, 0);
    const px = ctx.getImageData(0, 0, cv.width, cv.height).data;

    const small = this.width < 700;
    const stride = small ? 2 : 1;
    this.grid = G / stride;

    const pts: number[] = [];
    for (let j = 0; j < cv.height; j += stride)
      for (let i = 0; i < G; i += stride) {
        const k = (j * G + i) * 4;
        if (px[k + 3] > 6) pts.push(i, j, k);
      }
    const n = pts.length / 3;

    const target = new Float32Array(n * 3);
    const start = new Float32Array(n * 3);
    const color = new Float32Array(n * 3);
    const alpha = new Float32Array(n);
    const bright = new Float32Array(n);
    const seed = new Float32Array(n);
    const delay = new Float32Array(n);
    const r = rand(42);

    const k = this.opts.labels.length;
    const visH = 2 * this.camera.position.z * Math.tan((this.camera.fov * Math.PI) / 360);
    const hx = (visH * this.camera.aspect) / 2;
    const hy = visH / 2;
    this.centers = [];
    for (let c = 0; c < k; c++) {
      const a = (c / k) * Math.PI * 2 + 0.35 + (r() - 0.5) * 0.45;
      const rad = 0.5 + r() * 0.22;
      this.centers.push(new Vector3(Math.cos(a) * rad * hx * 1.05, Math.sin(a) * rad * hy * 1.1, (r() - 0.5) * 0.8));
    }
    const spread = Math.min(hx, hy);
    const gauss = () => {
      let u = 0;
      for (let q = 0; q < 4; q++) u += r();
      return (u - 2) / 0.58;
    };
    // sRGB -> linear-ish so colours match the photo on screen
    const lin = (v: number) => v / 255; // ShaderMaterial writes raw sRGB

    for (let q = 0; q < n; q++) {
      const i = pts[q * 3];
      const j = pts[q * 3 + 1];
      const o = pts[q * 3 + 2];
      const R = px[o], Gc = px[o + 1], B = px[o + 2], A = px[o + 3] / 255;
      const x = ((i + 0.5) / G) * 2 - 1;
      const y = -(((j + 0.5) / cv.height) * 2 - 1);
      const l = (0.2126 * R + 0.7152 * Gc + 0.0722 * B) / 255;
      target[q * 3] = x;
      target[q * 3 + 1] = y;
      target[q * 3 + 2] = 0; // flat, so the settled grid lines up with the photo
      color[q * 3] = lin(R);
      color[q * 3 + 1] = lin(Gc);
      color[q * 3 + 2] = lin(B);
      alpha[q] = A;
      bright[q] = l;
      seed[q] = r();

      if (r() < 0.14 || A < 0.6) {
        start[q * 3] = (r() - 0.5) * hx * 2;
        start[q * 3 + 1] = (r() - 0.5) * hy * 2;
        start[q * 3 + 2] = (r() - 0.5) * 1.2;
      } else {
        const c = this.centers[Math.floor(r() * k)];
        const sp = (0.04 + r() * 0.08) * spread;
        start[q * 3] = c.x + gauss() * sp * 1.4;
        start[q * 3 + 1] = c.y + gauss() * sp;
        start[q * 3 + 2] = c.z + gauss() * sp;
      }
      const fromFace = Math.hypot(x - 0.02, y - 0.45);
      delay[q] = Math.min(1, fromFace * 0.55 + r() * 0.45);
    }

    const geo = new BufferGeometry();
    geo.setAttribute("position", new BufferAttribute(target, 3));
    geo.setAttribute("aTarget", new BufferAttribute(target, 3));
    geo.setAttribute("aStart", new BufferAttribute(start, 3));
    geo.setAttribute("aColor", new BufferAttribute(color, 3));
    geo.setAttribute("aAlpha", new BufferAttribute(alpha, 1));
    geo.setAttribute("aBright", new BufferAttribute(bright, 1));
    geo.setAttribute("aSeed", new BufferAttribute(seed, 1));
    geo.setAttribute("aDelay", new BufferAttribute(delay, 1));
    this.points = new Points(geo, this.material);
    this.points.frustumCulled = false;
    this.group.add(this.points);

    if (this.opts.reduced) this.progress = 1;
    this.resize();
    this.loop();
  }

  /** Begin condensing into the portrait. */
  assemble(delayMs = 0) {
    if (this.opts.reduced) return;
    this.assembleFrom = performance.now() + delayMs;
  }

  setScatter(v: number) {
    this.scatterTarget = Math.max(0, Math.min(1, v));
    if (!this.running) this.loop();
  }

  setAccent(hex: string) {
    (this.material.uniforms.uAccent.value as Color).set(hex);
  }

  private onMove = (e: PointerEvent) => {
    const rect = this.container.getBoundingClientRect();
    this.mouseNdc.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -(((e.clientY - rect.top) / rect.height) * 2 - 1));
    // project onto z=0 plane
    const v = new Vector3(this.mouseNdc.x, this.mouseNdc.y, 0.5).unproject(this.camera);
    const dir = v.sub(this.camera.position).normalize();
    const t = -this.camera.position.z / dir.z;
    const p = this.camera.position.clone().add(dir.multiplyScalar(t));
    this.mouseTarget.set(p.x, p.y);
    this.mouseActiveTarget = e.pointerType === "touch" ? 0.7 : 1;
  };

  private onLeave = () => {
    this.mouseActiveTarget = 0;
    this.mouseNdc.set(0, 0);
  };

  private onVisibility = () => {
    if (!document.hidden) this.loop();
  };

  private resize() {
    const w = this.container.clientWidth || 1;
    const h = this.container.clientHeight || 1;
    this.width = w;
    this.height = h;
    this.renderer.setSize(w, h, false);
    this.renderer.domElement.style.width = "100%";
    this.renderer.domElement.style.height = "100%";
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    const visH = 2 * this.camera.position.z * Math.tan((this.camera.fov * Math.PI) / 360);
    const visW = visH * this.camera.aspect;
    const scale = Math.min((visH * 0.94) / 2, (visW * 0.98) / 2);
    this.material.uniforms.uScale.value = scale;
    // one grid cell in CSS px at z = 0
    this.material.uniforms.uCell.value = ((2 * scale) / this.grid) * (h / visH);
    // the photo covers exactly the square the settled grid occupies
    const photo = this.opts.photoEl;
    if (photo) {
      const side = 2 * scale * (h / visH);
      photo.style.width = `${side}px`;
      photo.style.height = `${side}px`;
      photo.style.left = `${(w - side) / 2}px`;
      photo.style.top = `${(h - side) / 2}px`;
    }
    this.material.uniforms.uPixelRatio.value = this.renderer.getPixelRatio();
    if (!this.running) this.renderOnce();
  }

  private loop = () => {
    if (this.running || !this.visible || document.hidden) return;
    this.running = true;
    const tick = () => {
      if (!this.visible || document.hidden) {
        this.running = false;
        return;
      }
      this.step();
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  };

  private renderOnce() {
    this.step();
  }

  private step() {
    const now = performance.now();
    const u = this.material.uniforms;
    const reduced = this.opts.reduced;
    if (!reduced) u.uTime.value = (now - this.clockStart) / 1000;

    if (this.assembleFrom > 0 && now >= this.assembleFrom) {
      this.progress = Math.min(1, (now - this.assembleFrom) / 3000);
    }
    u.uProgress.value = this.progress;

    this.scatter += (this.scatterTarget - this.scatter) * 0.12;
    u.uScatter.value = this.scatter;

    const sm = (a: number, b: number, x: number) => {
      const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };
    const photoOn = this.points ? sm(0.8, 1, this.progress) * (1 - sm(0.01, 0.14, this.scatter)) : 0;
    u.uFade.value = 1 - photoOn;
    if (this.opts.photoEl) this.opts.photoEl.style.opacity = photoOn.toFixed(3);

    this.mouseWorld.lerp(this.mouseTarget, 0.18);
    this.mouseActive += (this.mouseActiveTarget - this.mouseActive) * 0.08;
    (u.uMouse.value as Vector2).copy(this.mouseWorld);
    u.uMouseActive.value = this.mouseActive * (1 - photoOn);

    if (!reduced) {
      const free = 1 - photoOn;
      this.tilt.x += (this.mouseNdc.y * -0.07 * free - this.tilt.x) * 0.06;
      this.tilt.y += (this.mouseNdc.x * 0.14 * free - this.tilt.y) * 0.06;
      if (this.opts.photoEl) {
        const px = this.mouseNdc.x * 6 * photoOn;
        const py = -this.mouseNdc.y * 4 * photoOn;
        this.opts.photoEl.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0)`;
      }
      this.group.rotation.set(this.tilt.x, this.tilt.y, 0);
    }

    this.renderer.render(this.scene, this.camera);
    this.updateLabels(u.uTime.value);
  }

  private updateLabels(time: number) {
    const els = this.opts.labelEls;
    if (!els.length || !this.centers.length) return;
    const p = this.progress;
    const smooth = (a: number, b: number, x: number) => {
      const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };
    const show = Math.max(1 - smooth(0.04, 0.4, p), smooth(0.35, 0.9, this.scatter));
    const ang = time * 0.05;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    this.group.updateMatrixWorld();
    for (let i = 0; i < els.length; i++) {
      const el = els[i];
      const ctr = this.centers[i];
      if (!ctr) continue;
      if (show < 0.01) {
        if (el.style.opacity !== "0") el.style.opacity = "0";
        continue;
      }
      const v = new Vector3(c * ctr.x - s * ctr.z, ctr.y, s * ctr.x + c * ctr.z);
      if (this.scatter > 0.01) v.multiplyScalar(1 + 0.15 * this.scatter);
      v.applyMatrix4(this.group.matrixWorld).project(this.camera);
      const x = (v.x * 0.5 + 0.5) * this.width;
      const y = (-v.y * 0.5 + 0.5) * this.height;
      const inside = x > 10 && x < this.width - 10 && y > 10 && y < this.height - 10;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -160%)`;
      el.style.opacity = inside ? String(show.toFixed(3)) : "0";
    }
  }

  dispose() {
    cancelAnimationFrame(this.raf);
    this.running = false;
    this.io.disconnect();
    this.ro.disconnect();
    this.container.removeEventListener("pointermove", this.onMove);
    this.container.removeEventListener("pointerleave", this.onLeave);
    document.removeEventListener("visibilitychange", this.onVisibility);
    this.points?.geometry.dispose();
    this.material.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
