import * as THREE from 'three'
import { PIZZAS, hex, type Pizza } from '../data/pizzas'
import { clamp, type Carousel } from './carousel'
import { buildDust, buildFloaters, type Dust, type Floater } from './ingredients'
import type { Layout } from './layout'
import type { Assets, Source } from './loader'
import { bgFrag, flatVert, letterFrag, pizzaFrag, pizzaVert, shadowFrag, spriteFrag, spriteVert } from './shaders'

/** Parámetros de la entrada (0 = sin empezar, 1 = asentado). */
export interface Intro { bg: number; name: number; pizza: number; items: number }
export interface Frame {
  car: Carousel; time: number; dt: number; layout: Layout; mouse: { x: number; y: number }
  intro: Intro; size: number; reduced: boolean
}

const smooth = (t: number) => t * t * (3 - 2 * t)
const outCubic = (t: number) => 1 - (1 - t) ** 3
const outQuint = (t: number) => 1 - (1 - t) ** 5
export const win = (t: number, a: number, b: number) => clamp((t - a) / (b - a))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/** Avance del frente de color para un progreso de transición dado. */
export const waveAt = (t: number) => { const u = win(t, 0.04, 0.88); return u < 0.5 ? 1.6 * u * u + 0.2 * u : lerp(0.5, 1, 1 - (1 - (u - 0.5) * 2) ** 1.5) }
export const waveMax = (l: Layout) => Math.hypot(Math.max(l.cx, l.w - l.cx), Math.max(l.cy, l.h - l.cy)) * 1.42

const WARM = new THREE.Vector3(0.13, 0.04, 0.01)
const MAX_LETTERS = 8
const BLEND = {
  transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending,
  blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation,
} as const

interface NameTex { tex: THREE.Texture; letters: { u: number; w: number; x: number; adv: number }[]; em: number; capV: number; width: number; height: number }

class SpriteLayer {
  mesh: THREE.Mesh
  pos: Float32Array; cell: Float32Array; move: Float32Array; tone: Float32Array
  geo: THREE.InstancedBufferGeometry
  n = 0
  constructor(public max: number, mat: THREE.ShaderMaterial, order: number) {
    const g = (this.geo = new THREE.InstancedBufferGeometry())
    const q = new THREE.PlaneGeometry(1, 1)
    g.index = q.index; g.setAttribute('position', q.attributes.position)
    const mk = (name: string) => {
      const a = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4)
      a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(name, a); return a.array as Float32Array
    }
    this.pos = mk('aPos'); this.cell = mk('aCell'); this.move = mk('aMove'); this.tone = mk('aTone')
    this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = order
  }
  push(x: number, y: number, s: number, r: number, cx: number, cy: number, blur: number, al: number, mx: number, my: number, tilt: number, axis: number, shade: number, fog: number, mode: number) {
    if (this.n >= this.max || al < 0.004 || s < 0.5) return
    const i = this.n++ * 4
    this.pos.set([x, y, s, r], i); this.cell.set([cx, cy, blur, al], i); this.move.set([mx, my, tilt, axis], i); this.tone.set([shade, fog, mode, 0], i)
  }
  flush() {
    this.geo.instanceCount = this.n
    for (const k of ['aPos', 'aCell', 'aMove', 'aTone']) (this.geo.getAttribute(k) as THREE.BufferAttribute).needsUpdate = true
    this.mesh.visible = this.n > 0
    this.n = 0
  }
}

export class Stage {
  private r: THREE.WebGLRenderer
  private scene = new THREE.Scene()
  private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -10, 10)
  private bg: THREE.ShaderMaterial
  private bgMesh: THREE.Mesh
  private letters: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>[] = []
  private pizzas: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>[] = []
  private shadows: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>[] = []
  private back: SpriteLayer; private front: SpriteLayer
  private spriteMat: THREE.ShaderMaterial
  private names: NameTex[] = []
  private color: THREE.Texture[]; private normal: THREE.Texture[]
  private floaters: Floater[][]; private dust: Dust[]
  private pal = PIZZAS.map((p) => ({ base: vec(p.palette.base), light: vec(p.palette.light), deep: vec(p.palette.deep), letter: vec(p.palette.letter), glow: vec(p.palette.glow), d0: vec(p.dust[0]), d1: vec(p.dust[1]) }))
  private idle = 0
  private kick = 0; private kickV = 0
  private dpr = 1; private slow = 0; private fast = 0
  hi: boolean[] = PIZZAS.map(() => false)
  lost = false

  constructor(canvas: HTMLCanvasElement, a: Assets, forcedDpr?: number) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false, depth: false })
    this.r.outputColorSpace = THREE.LinearSRGBColorSpace
    this.r.sortObjects = true
    this.dpr = forcedDpr ?? Math.min(window.devicePixelRatio || 1, 2)
    this.fixed = forcedDpr !== undefined
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.lost = true })
    canvas.addEventListener('webglcontextrestored', () => { this.lost = false })

    this.color = a.color.map((s) => this.texture(s)); this.normal = a.normal.map((s) => this.texture(s, false))
    const atlas = this.texture(a.atlas)
    const plane = new THREE.PlaneGeometry(1, 1)

    const v3 = () => ({ value: new THREE.Vector3() }), v2 = () => ({ value: new THREE.Vector2() }), f = (value = 0) => ({ value })
    this.bg = new THREE.ShaderMaterial({
      vertexShader: flatVert, fragmentShader: bgFrag, depthTest: false, depthWrite: false,
      uniforms: { uRes: v2(), uC: v2(), uLight: v2(), uDpr: f(1), uTime: f(), uP: f(), uMax: f(1), uDir: f(1), uBoot: f(), uBootMax: f(1), uA0: v3(), uA1: v3(), uA2: v3(), uB0: v3(), uB1: v3(), uB2: v3(), uBase: { value: vec('#120B08') } },
    })
    this.bgMesh = new THREE.Mesh(plane, this.bg); this.bgMesh.renderOrder = 0; this.scene.add(this.bgMesh)

    for (let i = 0; i < MAX_LETTERS * 2; i++) {
      const m = new THREE.Mesh(plane, new THREE.ShaderMaterial({ ...BLEND, vertexShader: flatVert, fragmentShader: letterFrag, uniforms: { uMap: { value: null }, uRect: { value: new THREE.Vector4() }, uShift: f(), uSmear: f(), uAlpha: f(1), uCol: v3(), uShade: v3() } }))
      m.renderOrder = 10; this.letters.push(m); this.scene.add(m)
    }
    this.spriteMat = new THREE.ShaderMaterial({ ...BLEND, vertexShader: spriteVert, fragmentShader: spriteFrag, uniforms: { uMap: { value: atlas }, uFog: v3(), uShadow: v3(), uLCol: v3(), uDustA: v3(), uDustB: v3() } })
    this.back = new SpriteLayer(170, this.spriteMat, 20); this.front = new SpriteLayer(170, this.spriteMat, 40)
    this.scene.add(this.back.mesh, this.front.mesh)
    for (let i = 0; i < 2; i++) {
      for (let k = 0; k < 2; k++) {
        const s = new THREE.Mesh(plane, new THREE.ShaderMaterial({ ...BLEND, vertexShader: flatVert, fragmentShader: shadowFrag, uniforms: { uCol: v3(), uAlpha: f(), uSoft: f(0.5) } }))
        s.renderOrder = 28; this.shadows.push(s); this.scene.add(s)
      }
      const p = new THREE.Mesh(plane, new THREE.ShaderMaterial({ ...BLEND, vertexShader: pizzaVert, fragmentShader: pizzaFrag, uniforms: { uMap: { value: null }, uNorm: { value: null }, uQuad: f(1), uRot: f(), uSpin: f(), uAlpha: f(1), uGloss: f(1), uSlide: v2(), uL: v3(), uLCol: v3(), uAmb: v3(), uTaps: f(1) } }))
      p.renderOrder = 30 + i; this.pizzas.push(p); this.scene.add(p)
    }
    this.names = PIZZAS.map((p) => this.nameTexture(p))
    this.floaters = PIZZAS.map(buildFloaters)
    this.dust = buildDust(3, 46)
    for (const t of [...this.color, ...this.normal, atlas, ...this.names.map((n) => n.tex)]) this.r.initTexture(t)
  }
  private fixed = false

  private texture(s: Source, premul = true) {
    const t = new THREE.Texture(s as unknown as HTMLImageElement)
    t.colorSpace = THREE.NoColorSpace; t.premultiplyAlpha = premul
    t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter
    t.anisotropy = Math.min(4, this.r.capabilities.getMaxAnisotropy()); t.needsUpdate = true
    return t
  }

  /** Sustituye la foto por la de 2048 px sin que se note: misma imagen, más detalle. */
  upgrade(i: number, s: Source) {
    const t = this.texture(s); this.r.initTexture(t)
    const old = this.color[i]; this.color[i] = t; this.hi[i] = true
    old.dispose()
  }

  private nameTexture(p: Pizza): NameTex {
    const em = 520, c = document.createElement('canvas'), x = c.getContext('2d')!
    const font = `400 ${em}px Anton, Impact, sans-serif`
    x.font = font
    const ref = x.measureText('H'), cap = ref.actualBoundingBoxAscent
    const pad = 14
    const ms = [...p.name].map((ch) => { const m = x.measureText(ch); return { ch, l: m.actualBoundingBoxLeft, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight, adv: m.width } })
    c.width = Math.ceil(ms.reduce((s, m) => s + m.w + pad * 2, 0)); c.height = Math.ceil(cap * 1.05 + pad * 2)
    x.font = font; x.fillStyle = '#fff'; x.textBaseline = 'alphabetic'
    let u = 0, pen = 0
    const base = c.height - pad - cap * 0.025
    const letters = ms.map((m) => {
      x.fillText(m.ch, u + pad + m.l, base)
      const o = { u, w: m.w + pad * 2, x: pen - m.l - pad, adv: m.adv }
      u += m.w + pad * 2; pen += m.adv + em * 0.012
      return o
    })
    const tex = this.texture(c as unknown as HTMLImageElement)
    letters.forEach((l) => { l.u /= c.width })
    return { tex, letters: letters.map((l) => ({ ...l })), em, capV: cap / c.height, width: c.width, height: c.height }
  }

  resize(l: Layout) {
    this.r.setPixelRatio(this.dpr); this.r.setSize(l.w, l.h, false)
    this.cam.left = 0; this.cam.right = l.w; this.cam.top = 0; this.cam.bottom = -l.h; this.cam.updateProjectionMatrix()
  }

  /** Baja la resolución si el equipo no llega y la recupera si le sobra. */
  private adapt(dt: number, l: Layout) {
    if (this.fixed || dt > 0.25) return
    if (dt > 0.0225) { this.slow++; this.fast = 0 } else { this.fast++; if (this.fast > 30) this.slow = Math.max(0, this.slow - 1) }
    if (this.slow > 24 && this.dpr > 0.8) { this.dpr = Math.max(0.75, this.dpr * 0.82); this.slow = 0; this.resize(l) }
  }

  render(f: Frame) {
    if (this.lost) return
    const { car, layout: l, intro, mouse, reduced } = f
    this.adapt(f.dt, l)
    const adv = car.pos - car.origin, dir = adv < 0 ? -1 : 1, t = Math.min(1, Math.abs(adv))
    const iA = car.at(car.origin), iB = car.at(car.origin + dir)
    const A = this.pal[iA], B = this.pal[iB], mix = smooth(win(t, 0.12, 0.85))
    // Muelle que arrastra un poco todo lo que flota: la inercia del final.
    const dt = Math.min(f.dt, 0.033)
    this.kickV += (-(this.kick - clamp(car.vel, -3, 3)) * 90 - this.kickV * 11) * dt; this.kick += this.kickV * dt
    this.idle += dt * (reduced ? 0 : 0.055)

    const u = this.bg.uniforms
    u.uRes.value.set(l.w, l.h); u.uC.value.set(l.cx, l.h - l.cy); u.uTime.value = reduced ? 0 : f.time
    u.uLight.value.set(0.3 + mouse.x * 0.09, 0.84 + mouse.y * 0.07)
    u.uP.value = waveAt(t); u.uMax.value = waveMax(l); u.uDir.value = dir
    u.uBoot.value = intro.bg; u.uBootMax.value = Math.hypot(l.w, l.h) * 1.05
    u.uA0.value.copy(A.base); u.uA1.value.copy(A.light); u.uA2.value.copy(A.deep)
    u.uB0.value.copy(B.base); u.uB1.value.copy(B.light); u.uB2.value.copy(B.deep)
    this.bgMesh.scale.set(l.w, l.h, 1); this.bgMesh.position.set(l.w / 2, -l.h / 2, 0)

    const su = this.spriteMat.uniforms
    su.uFog.value.lerpVectors(A.base, B.base, mix); su.uLCol.value.lerpVectors(A.glow, B.glow, mix)
    su.uShadow.value.lerpVectors(A.deep, B.deep, mix).multiplyScalar(0.45).add(WARM); su.uDustA.value.lerpVectors(A.d0, B.d0, mix); su.uDustB.value.lerpVectors(A.d1, B.d1, mix)

    this.drawName(0, iA, 'out', t, f); this.drawName(1, iB, 'in', t, f)
    this.drawPizza(0, iA, -adv, t, 'out', f, mix, A, B); this.drawPizza(1, iB, dir - adv, t, 'in', f, mix, A, B)
    this.drawDust(f)
    this.drawFloaters(iA, 'out', t, dir, f); if (t > 0) this.drawFloaters(iB, 'in', t, dir, f)
    this.back.flush(); this.front.flush()
    this.r.render(this.scene, this.cam)
  }

  private drawName(slot: number, i: number, role: 'in' | 'out', t: number, f: Frame) {
    const n = this.names[i], l = f.layout, pal = this.pal[i], count = n.letters.length
    const rawW = n.letters.reduce((s, q) => s + q.adv, 0) + n.em * 0.012 * (count - 1)
    const texH = n.height, capPx = n.capV * texH
    let k = l.nameCap / capPx                                       // px de pantalla por px de textura
    k = Math.min(k, l.nameWidth / rawW)
    // Los nombres cortos respiran: el hueco sobrante se reparte entre letras.
    const spare = Math.max(0, Math.min(l.nameWidth, l.portrait ? l.w : l.w * 0.8) - rawW * k), track = Math.min(spare / Math.max(1, count - 1), l.nameCap * 0.075)
    const total = rawW * k + track * (count - 1)
    const x0 = l.cx - total / 2 - f.mouse.x * 14, top = l.nameTop + (l.portrait ? 0 : (l.nameCap - capPx * k) * 0.5) - f.mouse.y * -8
    for (let j = 0; j < MAX_LETTERS; j++) {
      const m = this.letters[slot * MAX_LETTERS + j], q = n.letters[j]
      let shift = 0, smear = 0, alpha = 1
      if (role === 'out') {
        const a = 0.03 + (j / count) * 0.26, w = win(t, a, a + 0.27)
        shift = w * w * (1.02 + 0.02 * j); smear = w > 0 && w < 1 ? w * 0.09 : 0
      } else {
        const a = 0.40 + (j / count) * 0.24, w = win(t, a, a + 0.34)
        shift = -(1 - outQuint(w)) * 1.02; smear = w > 0 && w < 1 ? (1 - w) ** 4 * 0.12 : 0
      }
      if (f.reduced) { alpha = role === 'out' ? 1 - win(t, 0, 0.5) : win(t, 0.5, 1); shift = 0; smear = 0 }
      if (role === 'out' && f.intro.name < 1) {
        const a = (j / count) * 0.5, w = win(f.intro.name, a, a + 0.5); shift = -(1 - outQuint(w)) * 1.02
      }
      if (!q || Math.abs(shift) >= 1 || alpha <= 0) { m.visible = false; continue }
      m.visible = true
      const w = q.w * k, h = texH * k, u = m.material.uniforms
      m.scale.set(w, h, 1); m.position.set(x0 + q.x * k + track * j + w / 2, -(top + (capPx * k) / 2), 0)
      u.uMap.value = n.tex; u.uRect.value.set(q.u, 0, q.w / n.width, 1)
      u.uShift.value = shift; u.uSmear.value = smear; u.uAlpha.value = alpha
      u.uCol.value.copy(pal.letter); u.uShade.value.set(0.88, 0.83, 0.81)
    }
  }

  private drawPizza(slot: number, i: number, d: number, t: number, role: 'in' | 'out', f: Frame, mix: number, A: Pal, B: Pal) {
    const { layout: l, car, intro, reduced } = f, m = this.pizzas[slot], [amb, con] = [this.shadows[slot * 2], this.shadows[slot * 2 + 1]]
    const show = Math.abs(d) < 0.999 && (slot === 0 || t > 0) && (slot === 1 || intro.pizza > 0)
    m.visible = amb.visible = con.visible = show
    if (!show) return
    const e = Math.abs(d)
    let x = car.xAt(d) * l.travel, lift = 1 - Math.cos(Math.min(1, e ** 1.1) * 1.35), scale = 1 - 0.2 * smooth(clamp(e)), alpha = 1
    // Rueda sobre su camino: el giro sale del recorrido, así se invierte solo al volver atrás.
    const roll = (q: number) => -(car.xAt(q) * l.travel) / (l.d / 2) * 1.18
    let rot = roll(d) - this.idle - this.kick * 0.10 + f.mouse.x * 0.03
    const eps = 0.012
    let vx = (car.xAt(d - eps) - car.xAt(d + eps)) / (2 * eps) * l.travel * car.vel
    let vr = ((roll(d - eps) - roll(d + eps)) / (2 * eps)) * car.vel
    const vy = -((1 - Math.cos(Math.min(1, clamp(e + eps) ** 1.1) * 1.35)) - lift) / eps * l.drop * Math.sign(-d || 1) * car.vel
    let y = lift * l.drop
    if (reduced) { x = 0; y = 0; scale = 1; rot = 0; vx = vr = 0; alpha = role === 'out' ? 1 - smooth(win(t, 0.3, 0.8)) : 1; if (role === 'in' && t < 0.3) alpha = 0 }
    if (intro.pizza < 1 && role === 'out') {
      const p = outQuint(intro.pizza), q = 1 - p
      y += q * (l.h * 1.05); rot += q * 5.4; scale *= 0.72 + 0.28 * p; vr = -((1 - intro.pizza) ** 4) * 9
    }
    const S = l.d * scale * f.size
    const px = l.cx + x - f.mouse.x * 10 - this.kick * 7, py = l.cy + y + f.mouse.y * 8
    const spin = clamp(vr * 0.0145, -0.2, 0.2), sx = clamp((vx * 0.0115) / (S / 2), -0.16, 0.16), sy = clamp((vy * 0.0115) / (S / 2), -0.1, 0.1)
    const amount = Math.max(Math.abs(spin), Math.hypot(sx, sy)), quad = 1.1 + Math.hypot(sx, sy)
    const u = m.material.uniforms
    m.scale.set(S * quad, S * quad, 1); m.position.set(px, -py, 0)
    u.uQuad.value = quad * 2; u.uMap.value = this.color[i]; u.uNorm.value = this.normal[i]
    u.uRot.value = rot; u.uSpin.value = spin; u.uSlide.value.set(sx, -sy); u.uAlpha.value = alpha
    u.uTaps.value = amount < 0.0025 ? 1 : Math.min(l.portrait ? 9 : 13, 4 + Math.round(amount * 90))
    u.uL.value.set(-0.42 + f.mouse.x * 0.42 - x / l.w * 0.7, 0.55 + f.mouse.y * 0.32, 0.72).normalize()
    u.uLCol.value.lerpVectors(A.glow, B.glow, mix); u.uAmb.value.set(0.17, 0.155, 0.15); u.uGloss.value = 1
    // Dos sombras: una ancha de ambiente y otra corta de contacto.
    const deep = role === 'out' ? A.deep : B.deep, far = 1 + e * 0.5
    amb.scale.set(S * 1.5, S * 1.5, 1); amb.position.set(px + S * 0.02 + x * 0.02, -(py + S * 0.085 * far), 0)
    amb.material.uniforms.uCol.value.copy(deep).multiplyScalar(0.35); amb.material.uniforms.uAlpha.value = 0.86 * alpha; amb.material.uniforms.uSoft.value = 0.62
    con.scale.set(S * 1.1, S * 1.1, 1); con.position.set(px + S * 0.006, -(py + S * 0.026), 0)
    con.material.uniforms.uCol.value.copy(deep).multiplyScalar(0.18); con.material.uniforms.uAlpha.value = 0.8 * alpha; con.material.uniforms.uSoft.value = 0.24
  }

  private drawFloaters(i: number, role: 'in' | 'out', t: number, dir: number, f: Frame) {
    const { layout: l, intro, time, mouse, car, reduced } = f
    const unit = l.portrait ? l.w * 0.9 : Math.min(l.w * 0.62, l.h * 1.02), hw = l.w / 2, hh = l.h / 2, diag = Math.hypot(l.w, l.h)
    const vel = Math.abs(car.vel)
    for (let k = 0; k < this.floaters[i].length; k++) {
      const p = this.floaters[i][k], near = Math.max(0, p.z), far = Math.max(0, -p.z)
      let x = p.x * hw, y = p.y * hh
      if (l.portrait) {
        // En vertical todo se recoge alrededor de la pizza y deja libre el texto.
        const ph = l.h / 2 - l.cy
        y = ph + p.y * l.d * (p.y < 0 ? 0.52 : 0.72); x = p.x * hw * (Math.abs(p.x) > 0.9 ? 1 : 1.42)
        if (p.z === 0.66) x = hw * 0.98 * Math.sign(p.x)
      }
      const live = reduced ? 0 : 1, fl = time * p.freq + p.phase
      const amp = unit * (0.008 + near * 0.012 + 0.006)
      x += Math.sin(fl) * amp * live; y += Math.cos(fl * 0.83 + 1) * amp * 1.25 * live
      let rot = p.rot + Math.sin(fl * 0.6) * 0.16 * live + this.idle * (p.spin * 0.25), size = p.size * unit, alpha = 1
      let blur = p.z > 0.5 ? (p.z - 0.5) * 0.11 : far * 0.026, tilt = p.flat ? Math.sin(fl * 0.7 + 2) * 0.5 * live + 0.25 : 0, mx = 0, my = 0
      const ang = Math.atan2(y - (l.h / 2 - l.cy), x) + p.swirl * (role === 'out' ? 0.35 : 0.5), depthK = 0.62 + near * 0.9 - far * 0.18

      if (reduced) alpha = role === 'out' ? 1 - win(t, 0.2, 0.6) : win(t, 0.5, 0.95)
      else if (role === 'out' && t > 0) {
        const w = win(t, p.outA, p.outB), e = w * w * (2.2 - 1.2 * w), go = diag * 0.92 * p.speed * depthK
        const dx = Math.cos(ang) * 0.86 - dir * 0.62, dy = Math.sin(ang) * 0.8 + 0.12
        x += dx * go * e; y += dy * go * e - e * e * unit * 0.12
        size *= 1 + e * near * 0.9; rot += p.spin * e * 1.25; if (p.flat) tilt += e * 3.2 * Math.sign(p.spin)
        blur += e * near * 0.05 + e * 0.012
        const v = w > 0 && w < 1 ? vel * 0.0105 * go * (4.4 * w - 3.6 * w * w) / (p.outB - p.outA) : 0
        mx = -dx * v; my = -dy * v
        alpha = 1 - win(w, 0.82, 1)
      } else if (role === 'in') {
        const w = win(t, p.inA, p.inB); if (w <= 0) continue
        const e = 1 - outCubic(w), side = dir * e * unit * (0.42 + near * 0.6)
        x += Math.cos(ang) * e * unit * 0.45 + side; y += Math.sin(ang) * e * unit * 0.4 - e * unit * 0.1
        // Unas llegan desde el fondo y otras pasan rozando la cámara.
        size *= p.fromNear ? 1 + e * 2.1 : 1 - e * 0.9
        blur += e * (p.fromNear ? 0.17 : 0.05); rot -= p.spin * e * 0.9; if (p.flat) tilt += e * 2.6
        const v = (1 - w) ** 2 * vel * 0.012 * unit; mx = -dir * v; my = 0
        alpha = win(w, 0, p.fromNear ? 0.3 : 0.16)
      }
      if (role === 'out' && intro.items < 1) {
        const a = (k / 18) * 0.42, w = win(intro.items, a, a + 0.58), q = 1 - outQuint(w)
        if (w <= 0) continue
        const cy = l.h / 2 - l.cy
        x = lerp(x, x * 0.1, q); y = lerp(y, cy + (y - cy) * 0.1, q); size *= 1 - q * 0.75; rot += q * p.spin; blur += q * 0.03
        alpha = win(w, 0, 0.12)
      }
      x -= (mouse.x * (p.z * 44 + 6) + this.kick * (10 + near * 46 - far * 4)); y -= mouse.y * (p.z * 34 + 4)
      const sx = l.w / 2 + x, sy = -(l.h / 2 - y)
      if (sx < -size * 1.6 || sx > l.w + size * 1.6 || sy > size * 1.6 || sy < -l.h - size * 1.6) continue
      const layer = p.z < 0 ? this.back : this.front, cap = 0.5
      const mxu = clamp(mx / size, -cap, cap) * 2, myu = clamp(my / size, -cap, cap) * 2
      // Sombra: cuanto más cerca de la cámara, más separada y más difusa.
      const h = p.z < 0 ? 0.12 : 0.16 + p.z * 0.36, sa = (p.z > 0.6 ? 0.16 : 0.5) * alpha * (1 - far * 0.6)
      layer.push(sx + size * h * 0.35, sy - size * h, size * 1.04, rot, p.cell[0], p.cell[1], blur + 0.07 + h * 0.16, sa, mxu, myu, tilt, p.phase, 1, 0, 1)
      const shade = p.shade * (1 - far * 0.2) * (near > 0.7 ? 0.9 : 1)
      layer.push(sx, sy, size, rot, p.cell[0], p.cell[1], blur, alpha, mxu, myu, tilt, p.phase, shade, far * 0.34, 0)
    }
  }

  private drawDust(f: Frame) {
    if (f.reduced) return
    const { layout: l, time, mouse, intro } = f
    const flow = f.car.pos
    for (const d of this.dust) {
      const wrap = (v: number) => ((((v + 1.15) % 2.3) + 2.3) % 2.3) - 1.15
      const k = 0.35 + (d.z + 1) * 0.6
      const x = wrap(d.x - flow * k * 0.9 + Math.sin(time * 0.2 * d.drift + d.phase) * 0.03), y = wrap(d.y + time * 0.012 * d.drift + Math.sin(flow * 3.1 + d.phase) * 0.05)
      const sx = l.w / 2 + x * l.w * 0.5 - mouse.x * d.z * 40, sy = -(l.h / 2 - y * l.h * 0.5) - mouse.y * d.z * 30
      const s = d.s * (l.portrait ? 0.85 : 1.15), blur = Math.abs(d.z) > 0.5 ? 0.9 : 0.3
      ;(d.z < 0.1 ? this.back : this.front).push(sx, sy, s * 2, 0, 0, 0, blur, 0.55 * win(intro.items, 0.3, 1), clamp(-f.car.vel * k * 0.35, -0.5, 0.5), 0, 0, 0, 1, 0, d.c ? 3 : 2)
    }
  }
}
type Pal = { base: THREE.Vector3; light: THREE.Vector3; deep: THREE.Vector3; letter: THREE.Vector3; glow: THREE.Vector3; d0: THREE.Vector3; d1: THREE.Vector3 }
function vec(h: string) { return new THREE.Vector3(...hex(h)) }
