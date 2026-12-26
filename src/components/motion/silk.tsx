"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const VERTEX = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

/** Folds are nested sine waves; light catches the slope facing the upper right. */
const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float time;
uniform vec2 light;
uniform float pool;
float cloth(vec2 p){
  float t=time*.055;
  p=mat2(.82,-.57,.57,.82)*p;
  p.x+=.55*sin(p.y*1.1+t*1.7)+.22*sin(p.y*2.3-t*1.2+p.x);
  p.y+=.35*cos(p.x*1.4-t)+.12*sin(p.x*3.1+t*1.5);
  return sin(p.x*2.5+.6*sin(p.y*1.3+t))*.5+.16*sin(p.x*5.7+p.y*1.4-t);
}
void main(){
  vec2 p=(gl_FragCoord.xy*2.-size)/size.y;
  float e=.012;
  float h=cloth(p);
  vec3 n=normalize(vec3(h-cloth(p+vec2(e,0.)),h-cloth(p+vec2(0.,e)),e*2.6));
  vec3 l=normalize(vec3(light,.62));
  float lit=max(dot(n,l),0.);
  float sheen=pow(max(dot(reflect(-l,n),vec3(0.,0.,1.)),0.),14.);
  vec3 c=vec3(.012,.011,.011)+vec3(.19,.128,.082)*lit*lit*lit+vec3(.62,.49,.3)*sheen*.55;
  // In a pooled scene the cloth is only bright where the light falls.
  vec2 q=p-vec2(light.x*1.75,light.y*.7);
  c*=mix(1.,.3+1.75*exp(-dot(q,q)*.62),pool);
  gl_FragColor=vec4(c,1.);
}`;

function setUp(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  const size = gl.getUniformLocation(program, "size");
  const time = gl.getUniformLocation(program, "time");
  const light = gl.getUniformLocation(program, "light");
  const pool = gl.getUniformLocation(program, "pool");
  return (seconds: number, x: number, y: number, pooled: boolean) => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(size, canvas.width, canvas.height);
    gl.uniform1f(time, seconds);
    gl.uniform2f(light, x, y);
    gl.uniform1f(pool, pooled ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

interface SilkProps {
  className?: string;
  start?: number;
  opening?: boolean;
}

/** Where the light rests, and where it comes in from. */
const rest = { x: 0.55, y: 0.5 };
const entry = { x: -1.5, y: 0.15 };
const SWEEP = 2.8;

/**
 * Dark silk moving slowly under warm light. Drawn small and scaled up, at 24
 * frames a second and only while on screen. A single still frame is shown to
 * visitors who prefer reduced motion; without WebGL the parent's gradient shows.
 *
 * With `opening`, the light first sweeps in from the left, then leans gently
 * towards the pointer.
 */
export function Silk({ className, start = 40, opening = false }: SilkProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const draw = canvas && setUp(canvas);
    if (!draw) return;

    let frame = 0;
    let last = 0;
    let elapsed = start;
    let sweep = opening && !reducedMotion ? 0 : 1;
    const pointer = { x: 0, y: 0 };
    const lean = { x: 0, y: 0 };
    const paint = () => {
      const eased = 1 - (1 - sweep) ** 3;
      draw(
        elapsed,
        entry.x + (rest.x - entry.x) * eased + lean.x,
        entry.y + (rest.y - entry.y) * eased + lean.y,
        opening,
      );
    };
    const onPointerMove = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 0.45;
      pointer.y = (0.5 - event.clientY / window.innerHeight) * 0.4;
    };
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < 41) return;
      const step = Math.min(now - last, 100) / 1000;
      elapsed += step;
      sweep = Math.min(1, sweep + step / SWEEP);
      lean.x += (pointer.x - lean.x) * 0.06;
      lean.y += (pointer.y - lean.y) * 0.06;
      last = now;
      paint();
    };

    const resizer = new ResizeObserver(() => {
      const scale = Math.min(0.5, 640 / canvas.clientWidth);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
      paint();
      canvas.style.opacity = "1";
    });
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !reducedMotion) frame = requestAnimationFrame(loop);
    });
    resizer.observe(canvas);
    watcher.observe(canvas);
    if (opening && !reducedMotion) window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      watcher.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [reducedMotion, start, opening]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none size-full opacity-0 transition-opacity duration-[1.6s]", className)}
    />
  );
}
