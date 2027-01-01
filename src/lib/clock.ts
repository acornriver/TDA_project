import { useEffect, useState } from 'react';

export const pad = (n: number, len = 2) => String(n).padStart(len, '0');

/** Current time in Seoul, ticking every second. */
export function useSeoulClock() {
    const [now, setNow] = useState(() => Date.now());
    useEffect(() => {
        const id = window.setInterval(() => setNow(Date.now()), 1000);
        return () => window.clearInterval(id);
    }, []);
    const k = new Date(now + 9 * 36e5); // read with getUTC* to get KST
    return {
        date: `${k.getUTCFullYear()}.${pad(k.getUTCMonth() + 1)}.${pad(k.getUTCDate())}`,
        time: `${pad(k.getUTCHours())}:${pad(k.getUTCMinutes())}:${pad(k.getUTCSeconds())}`,
    };
}
