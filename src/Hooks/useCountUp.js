import { useEffect, useState } from 'react';

export function useCountUp(target, start) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!start) return;
        let startTime = null;
        const duration = 1500;
        const animate = (time) => {
            if (!startTime) startTime = time;
            const progress = Math.min((time - startTime) / duration, 1);
            setCount(Math.floor(progress * target));

            if (progress < 1) requestAnimationFrame(animate);
        };
        setCount(0);
        requestAnimationFrame(animate);
    }, [start, target]);

    return count;
};