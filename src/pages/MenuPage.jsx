import Navbar from "../components/Navbar/Navbar";
import Menu from "../components/Menu/Menu";
import Footer from "../components/Footer/Footer";
import { useSiteContent } from "../hooks/useSiteContent";

export default function MenuPage() {
  const content = useSiteContent();

  return (
    <>
      <Navbar />
      <main className="inner-page">
        <section className="page-hero">
          <p className="section-label">Menu</p>
          <h1>Seasonal Italian signatures.</h1>
        </section>
        <Menu items={content.menuItems} />
      </main>
      <Footer contact={content.contact} />
    </>
  );
}
