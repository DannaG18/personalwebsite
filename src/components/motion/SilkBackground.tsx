import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../lib/motion';

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

// Bandas de "seda" azul que fluyen lentamente
const FRAG = `
precision highp float;
uniform vec2 r;
uniform float t;
uniform vec2 m;
void main(){
  vec2 uv = gl_FragCoord.xy / r;
  vec2 p = (gl_FragCoord.xy - .5 * r) / r.y;
  p += m * .08;
  float tt = t * .05;
  vec2 q = p;
  for (int i = 1; i < 6; i++) {
    float fi = float(i);
    q.x += .32 / fi * sin(fi * 1.9 * q.y + tt * 1.4 + .4 * fi);
    q.y += .22 / fi * cos(fi * 1.5 * q.x + tt * 1.1 + .9 * fi);
  }
  float band = .5 + .5 * sin(q.x * 2.6 + q.y * 1.7);
  float fold = .5 + .5 * sin(q.x * 5.5 - q.y * 1.4 + tt * 1.8);
  float sheen = pow(fold, 7.);
  vec3 deep = vec3(.010, .020, .060);
  vec3 mid  = vec3(.040, .110, .460);
  vec3 vivid= vec3(.120, .300, .950);
  vec3 hi   = vec3(.620, .740, 1.00);
  vec3 col = mix(deep, mid, smoothstep(.15, .85, band));
  col = mix(col, vivid, smoothstep(.70, 1., band) * .55);
  col += hi * sheen * .28 * smoothstep(.25, 1., band);
  // Más luz arriba a la derecha, oscuro abajo para fundirse con la página
  col *= mix(.25, 1.15, smoothstep(-.05, .95, uv.y * .75 + uv.x * .35));
  gl_FragColor = vec4(col, 1.);
}`;

export const SilkBackground: React.FC<{ className?: string }> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uR = gl.getUniformLocation(prog, 'r');
    const uT = gl.getUniformLocation(prog, 't');
    const uM = gl.getUniformLocation(prog, 'm');

    // Media resolución: es un degradado suave, no necesita más
    const resize = () => {
      const scale = Math.min(window.devicePixelRatio, 1.5) * 0.5;
      canvas.width = Math.max(1, Math.floor(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.floor(canvas.clientHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uR, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: MouseEvent) => {
      mouse.tx = e.clientX / window.innerWidth - 0.5;
      mouse.ty = 0.5 - e.clientY / window.innerHeight;
    };
    window.addEventListener('mousemove', onMove);

    const still = prefersReducedMotion();
    let visible = true;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(canvas);

    let raf = 0;
    const start = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      gl.uniform1f(uT, still ? 40 : (now - start) / 1000 + 40);
      gl.uniform2f(uM, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (still) cancelAnimationFrame(raf);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_at_70%_20%,#1636a8_0%,#071038_45%,#03060F_80%)] ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
};
