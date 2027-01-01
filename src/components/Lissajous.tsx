import { useEffect, useRef } from 'react';

type Props = {
    /** x frequency */
    a: number;
    /** y frequency */
    b: number;
    className?: string;
    /** radians per second the phase drifts */
    drift?: number;
    /** 1 = default dot density and jitter */
    intensity?: number;
    /** slowly morph a/b toward these and back, for the "merged" channel */
    morphTo?: { a: number; b: number };
};

const PH = '184, 255, 198';
const SAMPLES = 900;

/** Phosphor Lissajous figure, drawn like an oscilloscope in X-Y mode. */
const Lissajous = ({ a, b, className = '', drift = 0.35, intensity = 1, morphTo }: Props) => {
    const wrapRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const wrap = wrapRef.current;
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!wrap || !canvas || !ctx) return;

        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let W = 0, H = 0, dot = 1.6;
        let raf = 0;
        let visible = false;
        let phase = Math.PI / 4;
        let last = 0;
        let clock = 0;

        const freqs = () => {
            if (!morphTo) return [a, b];
            const k = (1 - Math.cos(clock * 0.18)) / 2; // 0 → 1 → 0
            return [a + (morphTo.a - a) * k, b + (morphTo.b - b) * k];
        };

        const point = (t: number, fa: number, fb: number): [number, number] => {
            const r = Math.min(W, H) * 0.42;
            return [W / 2 + Math.sin(fa * t + phase) * r, H / 2 + Math.sin(fb * t) * r];
        };

        const layout = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            W = wrap.clientWidth;
            H = wrap.clientHeight;
            canvas.width = Math.round(W * dpr);
            canvas.height = Math.round(H * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            dot = Math.min(2.4, Math.max(1.1, Math.min(W, H) / 260));
            if (reduced) drawStatic();
        };

        const drawStatic = () => {
            ctx.clearRect(0, 0, W, H);
            ctx.strokeStyle = `rgba(${PH}, 0.9)`;
            ctx.lineWidth = dot;
            ctx.beginPath();
            for (let i = 0; i <= SAMPLES; i++) {
                const [x, y] = point((i / SAMPLES) * Math.PI * 2, a, b);
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
        };

        const frame = (t: number) => {
            const dt = last ? Math.min(0.1, (t - last) / 1000) : 1 / 60;
            last = t;
            clock += dt;
            phase += drift * dt;
            const [fa, fb] = freqs();

            ctx.globalCompositeOperation = 'destination-out';
            ctx.fillStyle = 'rgba(0,0,0,0.2)';
            ctx.fillRect(0, 0, W, H);
            ctx.globalCompositeOperation = 'lighter';

            // faint full trace
            ctx.strokeStyle = `rgba(${PH}, 0.08)`;
            ctx.lineWidth = Math.max(1, dot * 0.6);
            ctx.beginPath();
            for (let i = 0; i <= SAMPLES; i++) {
                const [x, y] = point((i / SAMPLES) * Math.PI * 2, fa, fb);
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            // phosphor dots
            const jit = dot * 0.8 * intensity;
            const K = Math.floor(1400 * intensity);
            ctx.fillStyle = `rgba(${PH}, 0.45)`;
            for (let k = 0; k < K; k++) {
                const [x, y] = point(Math.random() * Math.PI * 2, fa, fb);
                ctx.fillRect(x - dot / 2 + (Math.random() - 0.5) * jit, y - dot / 2 + (Math.random() - 0.5) * jit, dot, dot);
            }

            // beam head
            const head = (clock * 1.4) % (Math.PI * 2);
            ctx.fillStyle = 'rgba(255,255,255,0.9)';
            for (let j = 0; j < 26; j++) {
                const [x, y] = point(head - j * 0.012, fa, fb);
                const s = dot * (1.9 - j * 0.05);
                ctx.fillRect(x - s / 2, y - s / 2, s, s);
            }

            if (visible) raf = requestAnimationFrame(frame);
        };

        const ro = new ResizeObserver(layout);
        ro.observe(wrap);
        layout();

        const io = new IntersectionObserver(([entry]) => {
            if (reduced) return;
            if (entry.isIntersecting && !visible) {
                visible = true;
                last = 0;
                raf = requestAnimationFrame(frame);
            } else if (!entry.isIntersecting && visible) {
                visible = false;
                cancelAnimationFrame(raf);
            }
        }, { threshold: 0.05 });
        io.observe(wrap);

        return () => {
            cancelAnimationFrame(raf);
            ro.disconnect();
            io.disconnect();
        };
    }, [a, b, drift, intensity, morphTo]);

    return (
        <div ref={wrapRef} className={`relative w-full h-full ${className}`}>
            <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full" />
        </div>
    );
};

export default Lissajous;
