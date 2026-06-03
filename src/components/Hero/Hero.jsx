import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const OliveBranch = ({ className = "" }) => (
  <svg className={`olive-branch ${className}`} viewBox="0 0 190 210" aria-hidden="true">
    <path d="M95 194C77 144 78 92 104 18" fill="none" stroke="currentColor" strokeWidth="2" />
    {[
      [82, 152, -32],
      [111, 124, 28],
      [86, 97, -28],
      [119, 70, 28],
      [101, 44, -22],
    ].map(([x, y, rotate]) => (
      <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="12" ry="25" transform={`rotate(${rotate} ${x} ${y})`} fill="currentColor" opacity="0.22" />
    ))}
  </svg>
);

const Hero = ({ content }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-copy > *", {
        y: 44,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.to(".hero-image-wrap img", {
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero-section" ref={sectionRef}>
      <OliveBranch className="branch-left" />
      <div className="section-shell hero-grid">
        <div className="hero-copy">
          <p className="review-line">
            <span>{content.rating}</span> {content.reviewText}
          </p>
          <h1>{content.title}</h1>
          <p className="hero-intro">{content.intro}</p>
          <div className="hero-actions">
            <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
              <Link className="button-primary" to="/reservations">
                {content.primaryCta}
              </Link>
            </motion.div>
            <motion.div whileHover={{ x: 4 }}>
              <Link className="button-secondary" to="/menu">
                {content.secondaryCta}
              </Link>
            </motion.div>
          </div>
        </div>
        <div className="hero-media">
          <OliveBranch className="branch-right" />
          <div className="hero-image-wrap">
            <img src={content.image} alt="Gnovi Cafe signature Italian dish" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
