import { motion, useReducedMotion } from 'framer-motion';

/** "2026" rolls over to "2027" like an odometer. */
const Rollover = ({ delay = 2.6, className = '' }: { delay?: number; className?: string }) => {
    const reduced = useReducedMotion();

    return (
        <span className={`inline-flex items-baseline leading-none tabular-nums ${className}`} aria-label="2027">
            <span aria-hidden="true">202</span>
            <span aria-hidden="true" className="relative inline-block overflow-hidden h-[1em] align-baseline">
                <motion.span
                    className="flex flex-col"
                    initial={{ y: reduced ? '-1em' : '0em' }}
                    animate={{ y: '-1em' }}
                    transition={{ delay: reduced ? 0 : delay, duration: 1.1, ease: [0.7, 0, 0.2, 1] }}
                >
                    <span className="h-[1em] text-white/30">6</span>
                    <span className="h-[1em] text-accent [text-shadow:0_0_24px_rgba(184,255,198,0.7)]">7</span>
                </motion.span>
            </span>
        </span>
    );
};

export default Rollover;
