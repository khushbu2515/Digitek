import { useEffect, useRef, useState } from "react";


export function useInView(options = { threshold: 0.3 }) {
    const ref = useRef(null);

    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => setVisible(entry.isIntersecting),
            options
        );

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return [ref, visible];
};
