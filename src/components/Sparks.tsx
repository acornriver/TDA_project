import { useEffect, useRef } from 'react';

const PH = '184, 255, 198';

type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; hot: boolean };

/** New-year phosphor bursts. Fires on its own; a click or tap fires one under the pointer. */
const Sparks = ({ className = '' }: { className?: string }) => {
    const wrapRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const wrap = wrapRef.current;
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!wrap || !canvas || !ctx) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        let W = 0, H = 0;
        let raf = 0;
        let last = 0;
        let visible = false;
        let next = performance.now() + 900;
        const ps: P[] = [];

        const layout = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            W = wrap.clientWidth;
            H = wrap.clientHeight;
            canvas.width = Math.round(W * dpr);
            canvas.height = Math.round(H * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        const burst = (x: number, y: number) => {
            const n = 90 + ((Math.random() * 70) | 0);
            const speed = Math.min(W, H) * (0.32 + Math.random() * 0.22);
            const rings = Math.random() < 0.45;
            for (let i = 0; i < n; i++) {
                const ang = (i / n) * Math.PI * 2 + Math.random() * 0.05;
                const v = speed * (rings ? 0.92 + Math.random() * 0.08 : Math.sqrt(Math.random()));
                const max = 1.1 + Math.random() * 0.9;
                ps.push({ x, y, vx: Math.cos(ang) * v, vy: Math.sin(ang) * v, life: max, max, hot: Math.random() < 0.12 });
            }
        };

        const frame = (t: number) => {
            const dt = last ? Math.min(0.05, (t - last) / 1000) : 1 / 60;
            last = t;

            if (t > next) {
                burst(W * (0.15 + Math.random() * 0.7), H * (0.12 + Math.random() * 0.45));
                next = t + 1100 + Math.random() * 1900;
            }

            ctx.globalCompositeOperation = 'destination-out';
            ctx.fillStyle = 'rgba(0,0,0,0.18)';
            ctx.fillRect(0, 0, W, H);
            ctx.globalCompositeOperation = 'lighter';

            const g = Math.min(W, H) * 0.22;
            for (let i = ps.length - 1; i >= 0; i--) {
                const p = ps[i];
                p.life -= dt;
                if (p.life <= 0) {
                    ps.splice(i, 1);
                    continue;
                }
                p.vx *= 1 - 1.6 * dt;
                p.vy = p.vy * (1 - 1.6 * dt) + g * dt;
                p.x += p.vx * dt;
                p.y += p.vy * dt;
                const k = p.life / p.max;
                const flicker = k < 0.35 ? (Math.random() < 0.5 ? 0 : 1) : 1;
                const s = p.hot ? 2.4 : 1.6;
                ctx.fillStyle = p.hot ? `rgba(255,255,255,${0.9 * k * flicker})` : `rgba(${PH}, ${0.85 * k * flicker})`;
                ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
            }

            if (visible) raf = requestAnimationFrame(frame);
        };

        const onDown = (e: PointerEvent) => {
            const r = canvas.getBoundingClientRect();
            const x = e.clientX - r.left, y = e.clientY - r.top;
            if (x < 0 || y < 0 || x > W || y > H) return;
            burst(x, y);
        };

        const ro = new ResizeObserver(layout);
        ro.observe(wrap);
        layout();

        const io = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && !visible) {
                visible = true;
                last = 0;
                raf = requestAnimationFrame(frame);
            } else if (!entry.isIntersecting && visible) {
                visible = false;
                cancelAnimationFrame(raf);
            }
        }, { threshold: 0.02 });
        io.observe(wrap);
        window.addEventListener('pointerdown', onDown, { passive: true });

        return () => {
            cancelAnimationFrame(raf);
            ro.disconnect();
            io.disconnect();
            window.removeEventListener('pointerdown', onDown);
        };
    }, []);

    return (
        <div ref={wrapRef} aria-hidden="true" className={`absolute inset-0 pointer-events-none ${className}`}>
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
        </div>
    );
};

export default Sparks;
