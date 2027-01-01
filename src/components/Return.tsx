import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Beam from './Beam';
import Reveal from './Reveal';
import SectionMark from './SectionMark';

const PH = '184, 255, 198';
const INSTAGRAM = 'https://www.instagram.com/tda.official__/';
const EMAIL = 'minhyuk@acornriver.work';

/** A standby trace: a quiet line that gathers into a pulse now and then. */
const Standby = () => {
    const wrapRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const wrap = wrapRef.current;
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!wrap || !canvas || !ctx) return;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        let W = 0, H = 0, raf = 0, visible = false, t0 = 0;
        const layout = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            W = wrap.clientWidth;
            H = wrap.clientHeight;
            canvas.width = Math.round(W * dpr);
            canvas.height = Math.round(H * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            if (reduced) draw(0);
        };

        const y = (x: number, time: number) => {
            const u = x / W;
            const c = ((time * 0.11) % 1.4) - 0.2; // pulse centre sweeps across
            const env = Math.exp(-Math.pow((u - c) / 0.035, 2));
            const wave = Math.sin(u * 140 - time * 9) * env * H * 0.38;
            const hum = Math.sin(u * 22 + time * 1.3) * H * 0.012;
            return H / 2 + wave + hum;
        };

        const draw = (time: number) => {
            ctx.globalCompositeOperation = 'destination-out';
            ctx.fillStyle = reduced ? 'rgba(0,0,0,1)' : 'rgba(0,0,0,0.25)';
            ctx.fillRect(0, 0, W, H);
            ctx.globalCompositeOperation = 'lighter';
            ctx.strokeStyle = `rgba(${PH}, 0.85)`;
            ctx.lineWidth = 1.4;
            ctx.shadowColor = `rgba(${PH}, 0.8)`;
            ctx.shadowBlur = 8;
            ctx.beginPath();
            for (let x = 0; x <= W; x += 2) {
                if (x === 0) ctx.moveTo(x, y(x, time));
                else ctx.lineTo(x, y(x, time));
            }
            ctx.stroke();
            ctx.shadowBlur = 0;
        };

        const frame = (t: number) => {
            if (!t0) t0 = t;
            draw((t - t0) / 1000);
            if (visible) raf = requestAnimationFrame(frame);
        };

        const ro = new ResizeObserver(layout);
        ro.observe(wrap);
        layout();
        const io = new IntersectionObserver(([entry]) => {
            if (reduced) return;
            if (entry.isIntersecting && !visible) {
                visible = true;
                raf = requestAnimationFrame(frame);
            } else if (!entry.isIntersecting && visible) {
                visible = false;
                cancelAnimationFrame(raf);
            }
        });
        io.observe(wrap);
        return () => {
            cancelAnimationFrame(raf);
            ro.disconnect();
            io.disconnect();
        };
    }, []);

    return (
        <div ref={wrapRef} aria-hidden="true" className="relative h-28 md:h-40 -mx-6 md:-mx-9">
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
        </div>
    );
};

const Return = () => (
    <section id="next" data-ch="02" data-label="Stand by" className="relative px-6 md:px-9 pt-28 md:pt-44 pb-24">
        <SectionMark ch="02" label="Stand by" meta="Next transmission · 2027" />

        <div className="-mx-2 md:-mx-4">
            <Beam text="SEE YOU SOON" intensity={1.4} duration={1.6} />
        </div>

        <Reveal className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-12 gap-8">
            <p className="md:col-span-8 font-sans font-light text-3xl md:text-6xl leading-[1.12] text-white break-keep">
                조만간 멋진 작업으로<br />돌아오겠습니다.
            </p>
            <p className="md:col-span-4 md:pt-3 font-sans font-light text-lg md:text-xl leading-relaxed text-white/60 break-keep">
                새로운 동료들과 함께 다음 작업을 준비하고 있습니다. 채널을 켜 두세요.
            </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-16 md:mt-24">
            <Standby />
        </Reveal>

        <Reveal delay={0.15} className="mt-10">
            <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 border-y border-accent/40 py-6 md:py-10 font-mono text-[7vw] md:text-[4.6vw] leading-none text-accent hover:bg-accent hover:text-black transition-colors duration-300 -mx-6 md:-mx-9 px-6 md:px-9"
            >
                <span className="break-all">@tda.official__</span>
                <ArrowUpRight className="shrink-0 w-[6vw] h-[6vw] md:w-[4vw] md:h-[4vw] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" strokeWidth={1} />
            </a>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:justify-between font-mono text-[11px] md:text-xs tracking-[0.22em] text-dim">
                <span className="uppercase">Follow for the next signal</span>
                <span>
                    <span className="uppercase">Contact</span>&nbsp;&nbsp;
                    <a href={`mailto:${EMAIL}`} className="text-white/80 hover:text-accent transition-colors">{EMAIL}</a>
                </span>
            </div>
        </Reveal>

        <footer className="mt-40 md:mt-56 pt-6 border-t border-white/10 flex flex-col md:flex-row gap-4 justify-between font-mono text-[10px] md:text-[11px] uppercase tracking-[0.22em] text-dim">
            <span className="text-accent">— Stand by<span className="animate-blink">_</span></span>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">Instagram</a>
            <a href={`mailto:${EMAIL}`} className="normal-case hover:text-accent transition-colors">{EMAIL}</a>
            <span>© 2027 TDA</span>
        </footer>
    </section>
);

export default Return;
