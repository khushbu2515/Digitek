import { useEffect, useState } from "react";

export function useScrollEffects() {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.pageYOffset);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return {
        scrollY,
        isScrolled: scrollY > 100,
        parallaxOffset: scrollY * 0.5
    };
}
