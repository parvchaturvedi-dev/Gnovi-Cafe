import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Gallery = ({ items }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gallery-tile", {
        y: 60,
        opacity: 0,
        scale: 0.96,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="gallery-section section-pad" ref={sectionRef}>
      <div className="section-shell">
        <div className="section-heading">
          <p className="section-label">Gallery</p>
          <h2>Fragments from the dining room.</h2>
        </div>
        <div className="masonry-gallery">
          {items.map((item, index) => (
            <figure className={`gallery-tile tile-${(index % 3) + 1}`} key={`${item.title}-${index}`}>
              <img src={item.image} alt={item.title} />
              <figcaption>{item.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
