import { forwardRef } from "react";
import { useScrollEffects } from "../../Hooks/useScrollEffects";

const Hero = forwardRef((_props, ref) => {
  const { parallaxOffset } = useScrollEffects();

  return (
    <section
      ref={ref}
      id="home"
      className="hero section"
      style={{
        opacity: 1,
        transform: `translateY(${parallaxOffset}px)`,
        transition: "opacity 0.6s, transform 0.6s",
      }}
    >
      <div className="hero-content">
      </div>
    </section>
  );
});

export default Hero;
