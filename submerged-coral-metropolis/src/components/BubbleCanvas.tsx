import { useEffect, useRef } from "react";

interface Bubble {
  x: number;
  y: number;
  r: number;
  speed: number;
  wobble: number;
  wobbleSpeed: number;
  opacity: number;
}

const BubbleCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, vx: 0, vy: 0 });
  const bubblesRef = useRef<Bubble[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let lastMouse = { x: 0, y: 0 };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMouseMove = (e: MouseEvent) => {
      const m = mouseRef.current;
      m.vx = e.clientX - lastMouse.x;
      m.vy = e.clientY - lastMouse.y;
      m.x = e.clientX;
      m.y = e.clientY;
      lastMouse = { x: e.clientX, y: e.clientY };

      const speed = Math.sqrt(m.vx * m.vx + m.vy * m.vy);
      const count = Math.min(3, Math.floor(speed / 8));
      for (let i = 0; i < count; i++) {
        bubblesRef.current.push({
          x: m.x + (Math.random() - 0.5) * 20,
          y: m.y + (Math.random() - 0.5) * 20,
          r: 2 + Math.random() * 6,
          speed: 0.5 + Math.random() * 1.5,
          wobble: Math.random() * Math.PI * 2,
          wobbleSpeed: 0.02 + Math.random() * 0.03,
          opacity: 0.4 + Math.random() * 0.4,
        });
      }
    };

    window.addEventListener("mousemove", onMouseMove);

    // Ambient bubbles
    const spawnAmbient = () => {
      if (bubblesRef.current.length < 60) {
        bubblesRef.current.push({
          x: Math.random() * canvas.width,
          y: canvas.height + 10,
          r: 1 + Math.random() * 4,
          speed: 0.3 + Math.random() * 0.8,
          wobble: Math.random() * Math.PI * 2,
          wobbleSpeed: 0.01 + Math.random() * 0.02,
          opacity: 0.15 + Math.random() * 0.25,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      spawnAmbient();

      bubblesRef.current = bubblesRef.current.filter((b) => {
        b.y -= b.speed;
        b.wobble += b.wobbleSpeed;
        b.x += Math.sin(b.wobble) * 0.5;
        b.opacity -= 0.001;

        if (b.y < -20 || b.opacity <= 0) return false;

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.strokeStyle = `hsla(195, 100%, 70%, ${b.opacity})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();

        // Highlight
        ctx.beginPath();
        ctx.arc(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.25, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(195, 100%, 90%, ${b.opacity * 0.6})`;
        ctx.fill();

        return true;
      });

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-20"
    />
  );
};

export default BubbleCanvas;
