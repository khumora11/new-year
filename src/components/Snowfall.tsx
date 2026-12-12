
import { useEffect, useRef } from "react";

export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationId = 0;
    let lastTime = 0;
    let mouseX = -1000;
    let mouseY = -1000;

    const flakes = Array.from({ length: 500 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2 + 1,
      speed: Math.random() * 1 + 0.5,
      wind: Math.random() * 0.4 - 0.2,
    }));

    const surfaces = Array.from(
  document.querySelectorAll<HTMLElement>(
    "nav, h1, h2, h3, p, button, a, section, [data-snow-surface]"
  )
    ).map((element) => ({
      element,
      amount: 0,
      max: 12 + Math.random() * 7,
    }));

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMouse = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const drawSnow = (
      x: number,
      y: number,
      w: number,
      amount: number
    ) => {
      if (w <= 0 || amount <= 0) return;

      ctx.beginPath();
      ctx.moveTo(x, y);

      const segments = Math.max(4, Math.floor(w / 8));

      for (let i = 0; i <= segments; i++) {
        const px = x + (w * i) / segments;
        const py = y + Math.sin(i * 2.1) * amount * 0.12
          + Math.cos(i * 3.7) * amount * 0.08;

        ctx.lineTo(px, py + amount * 0.15);
      }

      ctx.lineTo(x + w, y + amount);
      ctx.quadraticCurveTo(
        x + w / 2,
        y + amount * 1.2,
        x,
        y + amount
      );

      ctx.closePath();
      ctx.fillStyle = "rgba(245,250,255,0.92)";
      ctx.shadowColor = "#ffffff";
      ctx.shadowBlur = 5;
      ctx.fill();
      ctx.shadowBlur = 0;
    };

    const animate = (time: number) => {
      if (time - lastTime < 30) {
        animationId = requestAnimationFrame(animate);
        return;
      }

      lastTime = time;
      ctx.clearRect(0, 0, width, height);

      ctx.fillStyle = "rgba(255,255,255,0.9)";

      flakes.forEach((flake) => {
        const dx = flake.x - mouseX;
        const dy = flake.y - mouseY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        let pushX = 0;

        if (distance < 100 && distance > 0) {
          pushX = (dx / distance) * 1.5;
        }

        flake.y += flake.speed;
        flake.x += flake.wind + pushX;

        if (flake.y > height) {
          flake.y = -5;
          flake.x = Math.random() * width;
        }

        if (flake.x > width) flake.x = 0;
        if (flake.x < 0) flake.x = width;

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        ctx.fill();
      });

      surfaces.forEach((surface) => {
        const rect = surface.element.getBoundingClientRect();

        if (rect.bottom < 0 || rect.top > height) return;

        surface.amount = Math.min(
          surface.max,
          surface.amount + 0.002
        );

        drawSnow(
          rect.left,
          rect.top - 2,
          rect.width,
          surface.amount
        );
      });

      animationId = requestAnimationFrame(animate);
    };

    resize();
    animationId = requestAnimationFrame(animate);

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouse);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouse);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[100] h-full w-full"
      aria-hidden="true"
    />
  );
}
