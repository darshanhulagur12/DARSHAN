import { useEffect, useRef } from 'react'

// ─────────────────────────────────────────────────────────────────────────────
// GradientWave — WebGL animated fluid wave background
// Orange palette: warm cream → peach → apricot → muted orange
// ─────────────────────────────────────────────────────────────────────────────

// Vertex shader — creates a grid mesh and displaces vertices with sine waves
const VERT = `
attribute vec2 a_position;
attribute vec2 a_uv;
varying vec2 v_uv;
uniform float u_time;

// Layered wave displacement on the mesh
float wave(vec2 p, float freq, float speed, float amp) {
  return sin(p.x * freq + u_time * speed) * cos(p.y * freq * 0.6 + u_time * speed * 0.7) * amp;
}

void main() {
  v_uv = a_uv;
  vec2 pos = a_position;

  // Three overlapping wave layers for organic fluid motion
  float d  = wave(pos, 2.1, 0.38, 0.045);
  d += wave(pos, 3.7, 0.22, 0.028);
  d += wave(pos, 1.4, 0.55, 0.018);

  pos.y += d;
  gl_Position = vec4(pos, 0.0, 1.0);
}
`

// Fragment shader — smooth gradient across the warm orange palette
const FRAG = `
precision mediump float;
varying vec2 v_uv;
uniform float u_time;

// All colors kept in sRGB (0–1 range)
// #FFF4E8 → #FFF0DF → #FAD7B5 → #F6BD83 → #F2A65A → #E99646 → #D98236
vec3 col0 = vec3(1.000, 0.957, 0.910); // #FFF4E8  base cream
vec3 col1 = vec3(1.000, 0.941, 0.875); // #FFF0DF  light cream
vec3 col2 = vec3(0.980, 0.843, 0.710); // #FAD7B5  soft peach
vec3 col3 = vec3(0.965, 0.741, 0.514); // #F6BD83  light orange
vec3 col4 = vec3(0.949, 0.651, 0.353); // #F2A65A  apricot
vec3 col5 = vec3(0.914, 0.588, 0.275); // #E99646  warm orange
vec3 col6 = vec3(0.851, 0.510, 0.212); // #D98236  deep accent

// Piecewise linear palette interpolation across 7 stops in [0,1]
vec3 palette(float t) {
  t = clamp(t, 0.0, 1.0);
  if (t < 0.1667) return mix(col0, col1, t / 0.1667);
  if (t < 0.3333) return mix(col1, col2, (t - 0.1667) / 0.1667);
  if (t < 0.5000) return mix(col2, col3, (t - 0.3333) / 0.1667);
  if (t < 0.6667) return mix(col3, col4, (t - 0.5000) / 0.1667);
  if (t < 0.8333) return mix(col4, col5, (t - 0.6667) / 0.1667);
  return mix(col5, col6, (t - 0.8333) / 0.1667);
}

void main() {
  vec2 uv = v_uv;

  // Slow horizontal drift + gentle vertical oscillation
  float drift = sin(uv.x * 3.14159 + u_time * 0.18) * 0.08
              + cos(uv.y * 2.1    + u_time * 0.12) * 0.06
              + sin((uv.x + uv.y) * 1.8 + u_time * 0.09) * 0.04;

  // Bias toward lighter end: base is mostly cream, orange peaks in mid-lower area
  float t = uv.y * 0.55 + drift * 0.72 + 0.08;

  // A second, slower wave adds subtle diagonal banding without looking harsh
  float band = sin(uv.x * 2.5 - u_time * 0.14 + uv.y * 1.6) * 0.055;
  t += band;

  vec3 color = palette(t);

  // Very subtle vignette — keeps corners from looking too flat
  float vig = 1.0 - 0.08 * pow(length(uv - 0.5) * 1.6, 2.5);
  color *= vig;

  gl_FragColor = vec4(color, 1.0);
}
`

// Build a grid mesh — more vertices = smoother wave deformation
function buildGrid(cols: number, rows: number) {
  const positions: number[] = []
  const uvs: number[] = []
  const indices: number[] = []

  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      const x = (c / cols) * 2 - 1   // NDC [-1, 1]
      const y = (r / rows) * 2 - 1
      positions.push(x, y)
      uvs.push(c / cols, r / rows)   // UV [0, 1]
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const a = r * (cols + 1) + c
      const b = a + 1
      const d = a + (cols + 1)
      const e = d + 1
      indices.push(a, b, d, b, e, d)
    }
  }

  return { positions, uvs, indices }
}

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader {
  const shader = gl.createShader(type)!
  gl.shaderSource(shader, src)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error('[GradientWave] shader error:', gl.getShaderInfoLog(shader))
    gl.deleteShader(shader)
    throw new Error('Shader compile failed')
  }
  return shader
}

export default function GradientWave() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl', {
      antialias: false,     // not needed for fluid bg
      alpha: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
    })
    if (!gl) {
      // WebGL unavailable — the CSS fallback gradient on the canvas shows instead
      return
    }

    // ── Compile program ───────────────────────────────────────────────────────
    const vert = compileShader(gl, gl.VERTEX_SHADER, VERT)
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAG)
    const program = gl.createProgram()!
    gl.attachShader(program, vert)
    gl.attachShader(program, frag)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('[GradientWave] link error:', gl.getProgramInfoLog(program))
      return
    }
    gl.useProgram(program)

    // ── Build geometry ────────────────────────────────────────────────────────
    const COLS = 48
    const ROWS = 32
    const { positions, uvs, indices } = buildGrid(COLS, ROWS)

    const posBuf = gl.createBuffer()!
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(positions), gl.STATIC_DRAW)

    const uvBuf = gl.createBuffer()!
    gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uvs), gl.STATIC_DRAW)

    const idxBuf = gl.createBuffer()!
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf)
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW)

    // ── Attribute / uniform locations ────────────────────────────────────────
    const aPos = gl.getAttribLocation(program, 'a_position')
    const aUV  = gl.getAttribLocation(program, 'a_uv')
    const uTime = gl.getUniformLocation(program, 'u_time')

    // ── Resize handling ───────────────────────────────────────────────────────
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio ?? 1, 2)
      canvas.width  = canvas.clientWidth  * dpr
      canvas.height = canvas.clientHeight * dpr
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    // ── Render loop ───────────────────────────────────────────────────────────
    let raf: number
    const start = performance.now()

    const draw = () => {
      const t = (performance.now() - start) / 1000  // seconds

      gl.clearColor(1, 0.957, 0.91, 1)  // #FFF4E8 — matches col0
      gl.clear(gl.COLOR_BUFFER_BIT)

      // Position
      gl.bindBuffer(gl.ARRAY_BUFFER, posBuf)
      gl.enableVertexAttribArray(aPos)
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

      // UV
      gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf)
      gl.enableVertexAttribArray(aUV)
      gl.vertexAttribPointer(aUV, 2, gl.FLOAT, false, 0, 0)

      // Index buffer
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf)

      gl.uniform1f(uTime, t)
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0)

      raf = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      gl.deleteBuffer(posBuf)
      gl.deleteBuffer(uvBuf)
      gl.deleteBuffer(idxBuf)
      gl.deleteShader(vert)
      gl.deleteShader(frag)
      gl.deleteProgram(program)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        display: 'block',
        // CSS fallback for browsers without WebGL
        background: 'linear-gradient(160deg, #FFF4E8 0%, #FAD7B5 45%, #F2A65A 100%)',
      }}
    />
  )
}
