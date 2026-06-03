import SplashScreen from "../components/SplashScreen/SplashScreen";
import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import Menu from "../components/Menu/Menu";
import Gallery from "../components/Gallery/Gallery";
import Testimonials from "../components/Testimonials/Testimonials";
import Reservation from "../components/Reservation/Reservation";
import Footer from "../components/Footer/Footer";
import { useSiteContent } from "../hooks/useSiteContent";

export default function Home() {
  const content = useSiteContent();

  return (
    <>
      <SplashScreen />
      <Navbar />
      <main>
        <Hero content={content.hero} />
        <About content={content.about} />
        <Menu items={content.menuItems} />
        <section className="experience-section section-pad">
          <div className="section-shell experience-grid">
            {["Seasonal pantry", "Quiet service", "Italian craft"].map((item, index) => (
              <div className="experience-item reveal" key={item}>
                <span className="icon-placeholder" aria-hidden="true">
                  0{index + 1}
                </span>
                <h3>{item}</h3>
                <p>
                  A measured hospitality rhythm shaped by warm materials, precise detail, and
                  unhurried tableside care.
                </p>
              </div>
            ))}
          </div>
        </section>
        <Gallery items={content.gallery} />
        <Testimonials items={content.testimonials} />
        <Reservation contact={content.contact} image={content.about.image} />
      </main>
      <Footer contact={content.contact} />
    </>
  );
}
