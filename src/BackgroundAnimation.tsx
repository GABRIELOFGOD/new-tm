import { useEffect, useRef } from 'react'

/* ============================================================
   Lambda.ai Background Animation
   WebGL GLSL shader replicating the Unicorn Studio warp-tunnel
   light-streak effect from lambda.ai's hero section.

   Visual characteristics (from hero-screenshot.png):
   - Long curved/bent light streaks radiating outward from a
     center-upper vanishing point (~50% x, ~40% y)
   - Streaks curve/warp as they travel outward (fiber-optic feel)
   - Colors: mostly white/silver with iridescent cyan, blue,
     magenta, green thin highlights
   - Deep near-black background (#0b0b0b)
   - Streaks are very long relative to screen width
   - Overall feel: warp speed / light-speed tunnel
   ============================================================ */

const VERT_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`

const FRAG_SHADER = `
  precision highp float;

  uniform vec2  u_resolution;
  uniform float u_time;

  /* ---- helpers ---- */

  float hash(float n) { return fract(sin(n) * 43758.5453123); }
  float hash2(vec2 p)  { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }

  /* smooth noise */
  float noise(float x) {
    float i = floor(x);
    float f = fract(x);
    float u = f * f * (3.0 - 2.0 * f);
    return mix(hash(i), hash(i + 1.0), u);
  }

  /* ---- single streak ---- */
  /*
    Each streak is defined by:
      seed  — unique identifier
      uv    — normalised screen coords (0..1)
      time  — global time

    Returns brightness contribution of this streak at uv.
  */
  float streak(vec2 uv, float seed, float time) {
    /* Vanishing point — slightly above centre, drifts slowly */
    vec2 vp = vec2(
      0.50 + 0.02 * sin(time * 0.07 + seed),
      0.38 + 0.01 * cos(time * 0.05 + seed * 1.3)
    );

    /* Direction angle for this streak */
    float baseAngle = hash(seed) * 6.2832;
    float angle = baseAngle + time * 0.012 * (hash(seed + 0.5) - 0.5);

    /* Parametric ray from vanishing point */
    vec2 dir = vec2(cos(angle), sin(angle));

    /* Vector from vp to current pixel */
    vec2 delta = uv - vp;

    /* Project onto streak direction — t = distance along streak */
    float t = dot(delta, dir);
    if (t < 0.0) return 0.0;           /* behind vanishing point */

    /* Perpendicular distance to streak centre line */
    float perp = dot(delta, vec2(-dir.y, dir.x));

    /* Warp/curve: the streak bends slightly outward from centre */
    float curve = sin(angle * 2.0 + seed) * 0.18;
    float bend   = curve * t * t;          /* quadratic bend */
    perp -= bend;

    /* Streak width — very thin, wider further out (perspective) */
    float streakWidth = 0.0004 + t * 0.0006;

    /* Streak length window — streak has a head and tail */
    float speed     = 0.18 + hash(seed + 1.0) * 0.55;
    float phase     = hash(seed + 2.0);
    float cycleLen  = 0.55 + hash(seed + 3.0) * 0.40;
    float tNorm     = fract(time * speed * 0.1 + phase); /* 0..1 in cycle */
    float head      = tNorm * (1.0 + cycleLen);          /* leading edge */
    float tail      = head - cycleLen;

    /* Distance along streak, normalised to cycle */
    float tWorld    = t * (0.6 + hash(seed + 4.0) * 1.8); /* scale */
    if (tWorld > head || tWorld < max(0.0, tail)) return 0.0;

    /* Brightness along streak: bright at head, fades to tail */
    float along = (tWorld - max(0.0, tail)) / (head - max(0.0, tail));
    float brightAlong = pow(along, 0.4);

    /* Gaussian cross-section */
    float brightPerp = exp(-perp * perp / (2.0 * streakWidth * streakWidth));

    /* Fade in/out near vp and near screen edge */
    float fadeIn   = smoothstep(0.0, 0.08, t);
    float fadeEdge = 1.0 - smoothstep(0.55, 0.85, length(delta));

    return brightAlong * brightPerp * fadeIn * fadeEdge;
  }

  /* ---- main ---- */

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution;
    /* Correct for aspect ratio so streaks look right */
    float aspect = u_resolution.x / u_resolution.y;

    /* Work in aspect-corrected space */
    vec2 uvA = vec2(uv.x, uv.y / aspect * (u_resolution.y / u_resolution.x));
    /* Re-normalise to 0..1 vertical in corrected space */
    uvA.y = uv.y; /* keep as-is — correction applied per-streak if needed */

    vec3 col = vec3(0.043, 0.043, 0.043); /* #0b0b0b base */

    /* ---- streak palette ---- */
    /* Colors matching lambda.ai: white, cyan, blue, magenta, green */
    vec3 palWhite   = vec3(0.92, 0.92, 0.90);
    vec3 palCyan    = vec3(0.45, 0.90, 0.95);
    vec3 palBlue    = vec3(0.40, 0.55, 1.00);
    vec3 palMagenta = vec3(0.95, 0.40, 0.80);
    vec3 palGreen   = vec3(0.40, 0.95, 0.55);
    vec3 palGold    = vec3(0.98, 0.85, 0.40);

    vec3 palette[6];
    palette[0] = palWhite;
    palette[1] = palCyan;
    palette[2] = palBlue;
    palette[3] = palMagenta;
    palette[4] = palGreen;
    palette[5] = palGold;

    /* Most streaks should be white/silver */
    /* Distribute: 50% white, rest spread across colors */

    float totalBright = 0.0;
    vec3  totalColor  = vec3(0.0);

    /* Draw N streaks — more = richer but costs perf */
    /* 120 gives a good density on most GPUs */
    const int N = 120;
    for (int i = 0; i < N; i++) {
      float seed = float(i) * 17.37 + 0.5;
      float b    = streak(uv, seed, u_time);
      if (b > 0.0) {
        /* Pick color from palette weighted toward white */
        float cr   = hash(seed + 10.0);
        int   pidx = 0;
        if      (cr < 0.50) pidx = 0; /* white  50% */
        else if (cr < 0.65) pidx = 1; /* cyan   15% */
        else if (cr < 0.78) pidx = 2; /* blue   13% */
        else if (cr < 0.88) pidx = 3; /* magenta 10% */
        else if (cr < 0.95) pidx = 4; /* green   7% */
        else                pidx = 5; /* gold    5% */

        vec3 streakCol;
        if      (pidx == 0) streakCol = palWhite;
        else if (pidx == 1) streakCol = palCyan;
        else if (pidx == 2) streakCol = palBlue;
        else if (pidx == 3) streakCol = palMagenta;
        else if (pidx == 4) streakCol = palGreen;
        else                streakCol = palGold;

        /* Intensity — white streaks brighter, colored ones more saturated */
        float intensity = (pidx == 0)
          ? 0.75 + hash(seed + 20.0) * 0.25
          : 0.35 + hash(seed + 20.0) * 0.45;

        col += streakCol * b * intensity;
      }
    }

    /* Vignette — dark edges, darker at top/bottom */
    vec2 vig  = uv * 2.0 - 1.0;
    float v   = 1.0 - dot(vig * vec2(0.7, 1.1), vig * vec2(0.7, 1.1));
    v = clamp(v, 0.0, 1.0);
    v = pow(v, 0.6);
    col *= mix(0.05, 1.0, v);

    /* Subtle dark centre vignette to give depth at vanishing point */
    float centreD = length((uv - vec2(0.5, 0.38)) * vec2(1.0, 1.4));
    col *= 0.82 + 0.18 * smoothstep(0.0, 0.35, centreD);

    /* Tone-map: soft clamp */
    col = col / (col + vec3(0.5));
    col = pow(col, vec3(0.88));

    gl_FragColor = vec4(col, 1.0);
  }
`

export function BackgroundAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const glRef     = useRef<WebGLRenderingContext | null>(null)
  const progRef   = useRef<WebGLProgram | null>(null)
  const animRef   = useRef<number>(0)
  const startRef  = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    /* ---- init WebGL ---- */
    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
    }) as WebGLRenderingContext | null

    if (!gl) {
      /* WebGL not available — canvas stays hidden, CSS fallback shows */
      return
    }
    glRef.current = gl

    /* ---- compile shaders ---- */
    function compileShader(type: number, src: string): WebGLShader {
      const s = gl!.createShader(type)!
      gl!.shaderSource(s, src)
      gl!.compileShader(s)
      if (!gl!.getShaderParameter(s, gl!.COMPILE_STATUS)) {
        console.error('Shader error:', gl!.getShaderInfoLog(s))
        gl!.deleteShader(s)
        throw new Error('Shader compile error')
      }
      return s
    }

    const vert = compileShader(gl.VERTEX_SHADER,   VERT_SHADER)
    const frag = compileShader(gl.FRAGMENT_SHADER, FRAG_SHADER)

    const prog = gl.createProgram()!
    gl.attachShader(prog, vert)
    gl.attachShader(prog, frag)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error('Program link error:', gl.getProgramInfoLog(prog))
      throw new Error('Program link error')
    }
    progRef.current = prog

    /* ---- full-screen quad ---- */
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
      -1, -1,  1, -1, -1,  1,
      -1,  1,  1, -1,  1,  1,
    ]), gl.STATIC_DRAW)

    const posLoc = gl.getAttribLocation(prog, 'a_position')
    gl.enableVertexAttribArray(posLoc)
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

    const uRes  = gl.getUniformLocation(prog, 'u_resolution')
    const uTime = gl.getUniformLocation(prog, 'u_time')

    gl.useProgram(prog)

    /* ---- resize ---- */
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w   = canvas!.offsetWidth
      const h   = canvas!.offsetHeight
      canvas!.width  = w * dpr
      canvas!.height = h * dpr
      gl!.viewport(0, 0, canvas!.width, canvas!.height)
      gl!.uniform2f(uRes, canvas!.width, canvas!.height)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()

    /* ---- render loop ---- */
    startRef.current = performance.now()

    function render(now: number) {
      const t = (now - startRef.current) * 0.001 /* seconds */
      gl!.uniform1f(uTime, t)
      gl!.drawArrays(gl!.TRIANGLES, 0, 6)
      animRef.current = requestAnimationFrame(render)
    }

    animRef.current = requestAnimationFrame(render)

    /* ---- cleanup ---- */
    return () => {
      cancelAnimationFrame(animRef.current)
      ro.disconnect()
      gl.deleteProgram(prog)
      gl.deleteShader(vert)
      gl.deleteShader(frag)
      gl.deleteBuffer(buf)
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
        /* Fade edges so streaks don't hard-clip at screen edge */
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%), ' +
          'linear-gradient(to bottom, transparent 0%, black 6%, black 88%, transparent 100%)',
        maskImage:
          'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%), ' +
          'linear-gradient(to bottom, transparent 0%, black 6%, black 88%, transparent 100%)',
        WebkitMaskComposite: 'source-in',
        maskComposite: 'intersect',
      }}
    />
  )
}

export default BackgroundAnimation
