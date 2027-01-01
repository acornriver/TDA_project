import Beam from './Beam';
import Lissajous from './Lissajous';
import Reveal from './Reveal';
import SectionMark from './SectionMark';

const MERGE = { a: 5, b: 4 };

const Channel = ({ ch, label, a, b, delay }: { ch: string; label: string; a: number; b: number; delay: number }) => (
    <Reveal delay={delay} className="relative border border-accent/25 bg-black/40 aspect-square flex flex-col">
        <div className="flex justify-between px-4 pt-3 font-mono text-[10px] md:text-[11px] uppercase tracking-[0.22em] text-dim">
            <span><span className="text-accent">CH {ch}</span> &nbsp;{label}</span>
            <span className="flex items-center gap-2 text-accent">
                <span className="w-1.5 h-1.5 bg-accent shadow-[0_0_8px_rgba(184,255,198,0.9)] animate-blink" />
                Locked
            </span>
        </div>
        <div className="flex-1 min-h-0">
            <Lissajous a={a} b={b} drift={0.4} />
        </div>
        <div className="px-4 pb-3 font-mono text-[10px] md:text-[11px] uppercase tracking-[0.22em] text-dim">
            X:Y = {a}:{b}
        </div>
    </Reveal>
);

const Result = () => (
    <section data-ch="01" data-label="Result" className="relative px-6 md:px-9 py-28 md:py-44">
        <SectionMark ch="01" label="Result" meta="Open call 2026" />

        <div className="-mx-2 md:-mx-4">
            <Beam text="SIGNAL LOCKED" intensity={1.2} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mt-12 md:mt-20 mb-16 md:mb-24">
            <Reveal className="md:col-span-8">
                <p className="font-sans font-light text-4xl md:text-7xl leading-[1.08] text-white break-keep">
                    두 명의 예술가가<br />
                    <span className="text-accent [text-shadow:0_0_30px_rgba(184,255,198,0.35)]">최종 합격</span>했습니다.
                </p>
            </Reveal>
            <Reveal delay={0.15} className="md:col-span-4 md:pt-4">
                <p className="font-sans font-light text-lg md:text-xl leading-relaxed text-white/60 break-keep">
                    2026 오픈콜을 통해 두 명의 새로운 동료가 TDA와 함께합니다.
                    관심을 보내고 작업을 보내주신 모든 분께 진심으로 감사드립니다.
                </p>
            </Reveal>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-12 gap-3 md:gap-5 items-stretch">
            <div className="md:col-span-3">
                <Channel ch="A" label="Artist 01" a={3} b={2} delay={0} />
            </div>
            <div className="md:col-span-3 md:order-3">
                <Channel ch="B" label="Artist 02" a={1} b={2} delay={0.1} />
            </div>

            <Reveal delay={0.2} className="col-span-2 md:col-span-6 md:order-2 relative border border-accent/50 aspect-[4/3] md:aspect-auto flex flex-col shadow-[0_0_60px_-20px_rgba(184,255,198,0.35)]">
                <div className="flex justify-between px-4 pt-3 font-mono text-[10px] md:text-[11px] uppercase tracking-[0.22em] text-dim">
                    <span><span className="text-accent">A + B</span> &nbsp;TDA / 2027</span>
                    <span className="text-white/70">Merged</span>
                </div>
                <div className="flex-1 min-h-0">
                    <Lissajous a={3} b={2} morphTo={MERGE} drift={0.25} intensity={1.6} />
                </div>
                <div className="px-4 pb-3 flex justify-between font-mono text-[10px] md:text-[11px] uppercase tracking-[0.22em] text-dim">
                    <span>두 신호가 하나의 작업으로</span>
                    <span className="hidden sm:inline">Tuning…</span>
                </div>
            </Reveal>
        </div>
    </section>
);

export default Result;
