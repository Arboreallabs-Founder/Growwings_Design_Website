"use client";

import { useEffect, useRef } from "react";
import { pointer } from "@/lib/pointer";
import { useEnvironment } from "@/lib/hooks/useEnvironment";

// DESIGN.md signature: thousands of tiny geometric primitives (triangles,
// circles, diamonds, squares) scattered and clustering into an organic form,
// with hairline links suggesting a constellation. Re-skinned to the Grow Wings
// palette on cream — teal leads, copper/terracotta/charcoal as quiet accents.
const PALETTE = ["#33999B", "#33999B", "#885C38", "#C96D4A", "#2E2E2E"];
type Shape = "circle" | "triangle" | "diamond" | "square";
const SHAPES: Shape[] = ["circle", "triangle", "diamond", "square"];

type Node = {
  bx: number;
  by: number;
  size: number;
  shape: Shape;
  color: string;
  phase: number;
  speed: number;
  amp: number;
};

function drawShape(ctx: CanvasRenderingContext2D, n: Node, x: number, y: number) {
  const s = n.size;
  ctx.beginPath();
  switch (n.shape) {
    case "circle":
      ctx.arc(x, y, s, 0, Math.PI * 2);
      break;
    case "square":
      ctx.rect(x - s, y - s, s * 2, s * 2);
      break;
    case "diamond":
      ctx.moveTo(x, y - s);
      ctx.lineTo(x + s, y);
      ctx.lineTo(x, y + s);
      ctx.lineTo(x - s, y);
      ctx.closePath();
      break;
    case "triangle":
      ctx.moveTo(x, y - s);
      ctx.lineTo(x + s, y + s);
      ctx.lineTo(x - s, y + s);
      ctx.closePath();
      break;
  }
  ctx.fill();
}

export function HeroConstellation() {
  const { isTouch, reducedMotion, ready } = useEnvironment();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!ready) return;
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !parent) return;

    let W = 0;
    let H = 0;
    let nodes: Node[] = [];

    // Cluster the field toward the right so the text block can breathe on the
    // left while the constellation "owns" the visual (per DESIGN.md).
    const CLUSTER = { x: 0.7, y: 0.46 };

    const build = () => {
      const target = isTouch ? 90 : 200;
      nodes = [];
      let guard = 0;
      while (nodes.length < target && guard < target * 12) {
        guard++;
        const x = Math.random();
        const y = Math.random();
        const d = Math.hypot(x - CLUSTER.x, y - CLUSTER.y);
        // denser near the cluster centre, sparse drift at the edges
        if (Math.random() > Math.max(0.06, 1 - d * 1.5)) continue;
        nodes.push({
          bx: x,
          by: y,
          size: Math.random() * 2.4 + 1.6,
          shape: SHAPES[(Math.random() * SHAPES.length) | 0],
          color: PALETTE[(Math.random() * PALETTE.length) | 0],
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.5 + 0.2,
          amp: Math.random() * 10 + 4,
        });
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = parent.clientWidth;
      H = parent.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    const linkDist = Math.min(W, H) * 0.13;
    let raf = 0;
    let t = 0;

    const render = (animate: boolean) => {
      ctx.clearRect(0, 0, W, H);
      const px = reducedMotion || isTouch ? 0 : pointer.nx * 18;
      const py = reducedMotion || isTouch ? 0 : pointer.ny * 14;

      const pos = nodes.map((n) => {
        const dx = animate ? Math.cos(t * n.speed + n.phase) * n.amp : 0;
        const dy = animate ? Math.sin(t * n.speed + n.phase) * n.amp : 0;
        return { x: n.bx * W + dx + px, y: n.by * H + dy - py };
      });

      // hairline links — the "constellation"
      const ld = Math.min(W, H) * 0.13;
      ctx.lineWidth = 1;
      for (let i = 0; i < pos.length; i++) {
        for (let j = i + 1; j < pos.length; j++) {
          const dx = pos[i].x - pos[j].x;
          const dy = pos[i].y - pos[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < ld) {
            ctx.globalAlpha = (1 - dist / ld) * 0.12;
            ctx.strokeStyle = "#2E2E2E";
            ctx.beginPath();
            ctx.moveTo(pos[i].x, pos[i].y);
            ctx.lineTo(pos[j].x, pos[j].y);
            ctx.stroke();
          }
        }
      }

      // nodes
      for (let i = 0; i < nodes.length; i++) {
        ctx.globalAlpha = 0.55;
        ctx.fillStyle = nodes[i].color;
        drawShape(ctx, nodes[i], pos[i].x, pos[i].y);
      }
      ctx.globalAlpha = 1;
      void linkDist;
    };

    if (reducedMotion) {
      render(false);
      return () => ro.disconnect();
    }

    const loop = () => {
      t += 0.016;
      render(true);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [ready, reducedMotion, isTouch]);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
