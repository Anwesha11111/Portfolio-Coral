import { useEffect, useRef } from "react";

const CausticOverlay = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      time += 0.008;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const w = canvas.width;
      const h = canvas.height;
      const imageData = ctx.createImageData(w, h);
      const data = imageData.data;

      // Simplified caustic pattern using overlapping sine waves
      const step = 4; // sample every 4th pixel for performance
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const nx = x / w;
          const ny = y / h;

          const v1 = Math.sin(nx * 12 + time * 1.3) * Math.cos(ny * 10 - time * 0.7);
          const v2 = Math.sin((nx + ny) * 8 + time) * Math.cos((nx - ny) * 6 - time * 1.1);
          const v3 = Math.sin(nx * 5 - time * 0.5) * Math.sin(ny * 7 + time * 0.9);

          const val = (v1 + v2 + v3) / 3;
          const brightness = Math.max(0, val) * 255 * 0.12;

          // Fill the step x step block
          for (let dy = 0; dy < step && y + dy < h; dy++) {
            for (let dx = 0; dx < step && x + dx < w; dx++) {
              const idx = ((y + dy) * w + (x + dx)) * 4;
              data[idx] = brightness * 0.6;     // R
              data[idx + 1] = brightness * 0.9; // G
              data[idx + 2] = brightness;       // B
              data[idx + 3] = brightness * 2;   // A
            }
          }
        }
      }

      ctx.putImageData(imageData, 0, 0);
      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10"
      style={{ mixBlendMode: "screen" }}
    />
  );
};

export default CausticOverlay;
