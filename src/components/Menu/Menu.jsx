import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const categories = ["Pizza", "Pasta", "Coffee & Beverages", "Desserts"];

const Menu = ({ items }) => {
  const [activeCategory, setActiveCategory] = useState("Pizza");
  const sectionRef = useRef(null);
  const filteredItems = items.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".menu-card", {
        y: 42,
        opacity: 0,
        scale: 0.97,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="menu-section section-pad" ref={sectionRef}>
      <div className="section-shell">
        <div className="section-heading split-heading">
          <div>
            <p className="section-label">Signature Menu</p>
            <h2>Italian classics with a Gnovi hand.</h2>
          </div>
          <div className="category-tabs" role="tablist" aria-label="Menu categories">
            {categories.map((category) => (
              <button
                className={activeCategory === category ? "active" : ""}
                key={category}
                onClick={() => setActiveCategory(category)}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        <motion.div className="menu-grid" layout>
          {filteredItems.map((item) => (
            <motion.article className="menu-card" key={item.title} layout whileHover={{ y: -8 }}>
              <div className="menu-card-image">
                <img src={item.image} alt={item.title} />
              </div>
              <div>
                <span>{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Menu;
