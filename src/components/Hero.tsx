import { motion } from 'framer-motion';
import Beam from './Beam';
import Rollover from './Rollover';
import Sparks from './Sparks';
import { LOGO_H, LOGO_STROKES, LOGO_W } from '../lib/logo';

const LOGO_SHAPE = { strokes: LOGO_STROKES, w: LOGO_W, h: LOGO_H };

const fade = (delay: number) => ({
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { delay, duration: 1.2 },
});

const Hero = () => (
    <section id="top" data-ch="00" data-label="New year" className="relative min-h-[100svh] flex flex-col justify-between px-6 md:px-9 pt-24 md:pt-28 pb-20 md:pb-24 overflow-hidden">
        <Sparks />

        <motion.div {...fade(0.4)} className="relative grid grid-cols-2 md:grid-cols-4 gap-y-2 font-mono text-[10px] md:text-[11px] uppercase tracking-[0.22em] text-dim">
            <span>Transmission / 2027</span>
            <span className="text-right md:text-left">Seoul · 37.56N</span>
            <span className="hidden md:block">Media art collective</span>
            <span className="hidden md:block text-right text-accent">● Signal locked</span>
        </motion.div>

        <div className="relative grid grid-cols-1 md:grid-cols-12 items-end gap-6">
            <div className="md:col-span-7 -ml-2 md:-ml-4">
                <Beam as="h1" text="TDA" shape={LOGO_SHAPE} duration={2.8} intensity={1.35} />
            </div>
            <motion.div {...fade(1.6)} className="md:col-span-5 md:text-right">
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-dim mb-2 md:mb-4">Happy new year</p>
                <Rollover className="font-mono font-medium text-[28vw] md:text-[13vw] tracking-[-0.06em] text-white" />
            </motion.div>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <motion.div {...fade(3.2)} className="md:col-span-7 space-y-5 md:space-y-7">
                <p className="font-sans font-light text-3xl md:text-6xl leading-[1.12] text-white break-keep">
                    새해 복 많이<br />받으세요.
                </p>
                <p className="font-sans font-light text-base md:text-xl leading-relaxed text-white/60 break-keep max-w-xl">
                    TDA는 보이지 않는 것을 신호로 옮기는 서울의 미디어 아트 콜렉티브입니다.
                </p>
            </motion.div>
            <motion.div {...fade(3.6)} className="md:col-span-5 md:text-right font-mono text-[11px] uppercase tracking-[0.22em] text-dim space-y-1">
                <p className="text-white/80">Two new signals, one collective</p>
                <p className="[@media(pointer:fine)]:block hidden">Click anywhere to celebrate ✦</p>
                <p>Scroll to tune ↓</p>
            </motion.div>
        </div>
    </section>
);

export default Hero;
