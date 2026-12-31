"use client";

import { useEffect, useRef } from "react";

interface Star {
    x: number;
    y: number;
    radius: number;
    alpha: number;
    speed: number;
}

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    alpha: number;
    color: string;
    decay: number;
}

export default function StarryFireworks() {
    const canvasRef = useRef < HTMLCanvasElement | null > (null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;
        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        const handleResize = () => {
            if (!canvas) return;
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };
        window.addEventListener("resize", handleResize);

        const stars: Star[] = Array.from({ length: 130 }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.6 + 0.4,
            alpha: Math.random(),
            speed: Math.random() * 0.015 + 0.005,
        }));

        let particles: Particle[] = [];
        const colors = ["#e879f9", "#c084fc", "#fde047", "#38bdf8", "#f472b6"];

        const createFirework = (x: number, y: number) => {
            const color = colors[Math.floor(Math.random() * colors.length)];
            for (let i = 0; i < 38; i++) {
                const angle = (Math.PI * 2 * i) / 38;
                const speed = Math.random() * 3.5 + 1;
                particles.push({
                    x,
                    y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    alpha: 1,
                    color,
                    decay: Math.random() * 0.015 + 0.012,
                });
            }
        };

        const fireworkInterval = window.setInterval(() => {
            createFirework(
                Math.random() * (width * 0.8) + width * 0.1,
                Math.random() * (height * 0.5) + height * 0.1
            );
        }, 2400);

        const handleClick = (e: MouseEvent) => {
            createFirework(e.clientX, e.clientY);
        };
        window.addEventListener("click", handleClick);

        const render = () => {
            ctx.clearRect(0, 0, width, height);

            stars.forEach((star) => {
                star.alpha += star.speed;
                if (star.alpha > 1 || star.alpha < 0.2) star.speed *= -1;
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
                ctx.fill();
            });

            particles = particles.filter((p) => p.alpha > 0);
            particles.forEach((p) => {
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.03;
                p.alpha -= p.decay;

                ctx.beginPath();
                ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = Math.max(p.alpha, 0);
                ctx.fill();
                ctx.globalAlpha = 1;
            });

            animationFrameId = window.requestAnimationFrame(render);
        };

        render();

        return () => {
            window.cancelAnimationFrame(animationFrameId);
            window.clearInterval(fireworkInterval);
            window.removeEventListener("resize", handleResize);
            window.removeEventListener("click", handleClick);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "none",
                zIndex: 0,
            }}
        />
    );
}