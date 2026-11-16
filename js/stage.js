// The 3D workbench: orthographic isometric camera, toon lighting, soft ground shadow,
// and an ink-outline post pass (edges from depth + normal discontinuities).
import * as THREE from '../vendor/three.module.js';
import { C } from './kit.js';

const ELEV = THREE.MathUtils.degToRad(33);
const BASE = 12.6; // world units visible vertically at zoom 1

export class Stage {
  constructor(canvas) {
    this.canvas = canvas;
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, preserveDrawingBuffer: true }));
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.setClearColor(0x000000, 0);

    this.scene = new THREE.Scene();
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
    this.camera.layers.enable(1);

    this.scene.add(new THREE.HemisphereLight(0xffffff, 0xf1dfc6, 1.15));
    const sun = (this.sun = new THREE.DirectionalLight(0xffffff, 2.1));
    sun.position.set(-7, 14, 6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 50 });
    sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.03; sun.shadow.radius = 5;
    this.scene.add(sun, sun.target);

    const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShadowMaterial({ color: 0x5a3d1e, opacity: 0.2 }));
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; ground.layers.set(1);
    this.scene.add(ground);
    const grid = new THREE.GridHelper(40, 40, 0xcdb89a, 0xdccbb0);
    grid.material.transparent = true; grid.material.opacity = 0.42; grid.position.y = 0.002; grid.layers.set(1);
    this.scene.add(grid);

    this.root = new THREE.Group();
    this.scene.add(this.root);

    // post pass
    this.colorRT = new THREE.WebGLRenderTarget(2, 2, { samples: 4, type: THREE.HalfFloatType });
    this.normalRT = new THREE.WebGLRenderTarget(2, 2, { depthTexture: new THREE.DepthTexture(2, 2) });
    this.normalRT.texture.minFilter = this.normalRT.texture.magFilter = THREE.NearestFilter;
    this.normalMat = new THREE.MeshNormalMaterial();
    this.postMat = new THREE.ShaderMaterial({
      uniforms: {
        tColor: { value: this.colorRT.texture }, tNormal: { value: this.normalRT.texture }, tDepth: { value: this.normalRT.depthTexture },
        px: { value: new THREE.Vector2() }, ink: { value: new THREE.Color(C.ink) }, on: { value: 1 }, thick: { value: 1 },
      },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `
        varying vec2 vUv; uniform sampler2D tColor, tNormal, tDepth; uniform vec2 px; uniform vec3 ink; uniform float on, thick;
        float D(vec2 o){ return texture2D(tDepth, vUv + o).x; }
        vec4 N(vec2 o){ return texture2D(tNormal, vUv + o); }
        void main(){
          vec4 col = texture2D(tColor, vUv);
          vec2 o = px * thick;
          float d0 = D(vec2(0.0));
          float lap = abs(D(vec2(o.x,0.0)) + D(vec2(-o.x,0.0)) - 2.0*d0) + abs(D(vec2(0.0,o.y)) + D(vec2(0.0,-o.y)) - 2.0*d0);
          vec4 nd = abs(N(vec2(o.x,0.0)) - N(vec2(-o.x,0.0))) + abs(N(vec2(0.0,o.y)) - N(vec2(0.0,-o.y)));
          float e = max(smoothstep(0.0006, 0.0016, lap), smoothstep(0.35, 0.8, length(nd)));
          e *= on;
          vec3 rgb = col.a > 0.0001 ? col.rgb / col.a : vec3(0.0);
          float a = col.a * (1.0 - e) + e;
          gl_FragColor = vec4(mix(rgb, ink, e), 1.0);
          #include <colorspace_fragment>
          gl_FragColor = vec4(gl_FragColor.rgb * a, a);
        }`,
      depthTest: false, depthWrite: false,
    });
    this.postScene = new THREE.Scene();
    const tri = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.postMat); tri.frustumCulled = false;
    this.postScene.add(tri);
    this.postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    this.home = { zoom: 1, target: new THREE.Vector3(0, 1.2, 0), azimuth: 45 };
    this.target = this.home.target.clone();
    this.zoom = 1; this.azimuth = THREE.MathUtils.degToRad(45); this.azGoal = this.azimuth;
    this.w = 2; this.h = 2;
    this._v = new THREE.Vector3();
  }

  setSize(w, h, pr) {
    this.w = Math.max(2, w); this.h = Math.max(2, h);
    this.pr = pr ?? (this.lowQuality ? 1 : Math.min(Math.max(window.devicePixelRatio || 1, 1.5), 2));
    this.renderer.setPixelRatio(this.pr);
    this.renderer.setSize(this.w, this.h, false);
    const W = Math.round(this.w * this.pr), H = Math.round(this.h * this.pr);
    this.colorRT.setSize(W, H); this.normalRT.setSize(W, H);
    this.postMat.uniforms.px.value.set(1 / W, 1 / H);
    this.postMat.uniforms.thick.value = this.pr * 0.75;
  }

  // view: { zoom, target: [x,y,z], azimuth: degrees }
  setView(view = {}, instant = true) {
    this.home = {
      zoom: view.zoom ?? 1,
      target: new THREE.Vector3(...(view.target ?? [0, 1.2, 0])),
      azimuth: view.azimuth ?? 45,
    };
    if (instant) this.resetView();
  }
  resetView() {
    this.zoom = this.home.zoom; this.target.copy(this.home.target);
    this.azimuth = this.azGoal = THREE.MathUtils.degToRad(this.home.azimuth);
  }
  rotate(dir) { this.azGoal += dir * Math.PI / 4; }
  zoomBy(f) { this.zoom = THREE.MathUtils.clamp(this.zoom * f, 0.35, 4); }
  unitsPerPx() { return BASE / (this.zoom * this.fit()) / this.h; }
  // Narrow stages zoom out so the scene still fits.
  fit() { return Math.min(1, (this.w / this.h) / 1.25); }
  pan(dx, dy) {
    const u = this.unitsPerPx();
    const right = this._v.setFromMatrixColumn(this.camera.matrixWorld, 0);
    this.target.addScaledVector(right, -dx * u);
    const up = this._v.setFromMatrixColumn(this.camera.matrixWorld, 1);
    this.target.addScaledVector(up, dy * u);
  }

  updateCamera(dt = 0) {
    if (dt) this.azimuth += (this.azGoal - this.azimuth) * Math.min(1, dt * 9);
    const cam = this.camera;
    const hh = BASE / (this.zoom * this.fit()) / 2, hw = hh * (this.w / this.h);
    cam.left = -hw; cam.right = hw; cam.top = hh; cam.bottom = -hh;
    const d = 60, ce = Math.cos(ELEV);
    cam.position.set(
      this.target.x + Math.sin(this.azimuth) * ce * d,
      this.target.y + Math.sin(ELEV) * d,
      this.target.z + Math.cos(this.azimuth) * ce * d,
    );
    cam.lookAt(this.target);
    cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  }

  // World position -> CSS pixel position inside the canvas box.
  project(v, out = {}) {
    this._v.copy(v).project(this.camera);
    out.x = (this._v.x * 0.5 + 0.5) * this.w; out.y = (-this._v.y * 0.5 + 0.5) * this.h;
    return out;
  }

  render(dt = 0) {
    this.updateCamera(dt);
    const r = this.renderer, cam = this.camera;
    r.setRenderTarget(this.colorRT); r.setClearColor(0x000000, 0); r.clear();
    r.render(this.scene, cam);
    if (this.postMat.uniforms.on.value) {
      cam.layers.set(0);
      this.scene.overrideMaterial = this.normalMat;
      const sh = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false;
      r.setRenderTarget(this.normalRT); r.clear();
      r.render(this.scene, cam);
      r.shadowMap.autoUpdate = sh;
      this.scene.overrideMaterial = null;
      cam.layers.enableAll(); cam.layers.set(0); cam.layers.enable(1);
    }
    r.setRenderTarget(null); r.clear();
    r.render(this.postScene, this.postCam);
    // labels (layer 2) are drawn last, straight to the screen, so ink lines never cross them
    cam.layers.set(2); r.autoClear = false;
    r.render(this.scene, cam);
    r.autoClear = true; cam.layers.set(0); cam.layers.enable(1);
  }

  setOutline(on) { this.postMat.uniforms.on.value = on ? 1 : 0; }

  // Render the current scene to a small PNG data URL (used for lesson thumbnails).
  snapshot(w, h) {
    const keep = [this.w, this.h, this.pr];
    this.setSize(w, h, 2);
    this.render(0);
    const url = this.canvas.toDataURL('image/png');
    this.setSize(...keep);
    return url;
  }
}
