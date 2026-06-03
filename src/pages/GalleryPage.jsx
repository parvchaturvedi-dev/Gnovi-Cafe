import Navbar from "../components/Navbar/Navbar";
import Gallery from "../components/Gallery/Gallery";
import Footer from "../components/Footer/Footer";
import { useSiteContent } from "../hooks/useSiteContent";

export default function GalleryPage() {
  const content = useSiteContent();

  return (
    <>
      <Navbar />
      <main className="inner-page">
        <section className="page-hero">
          <p className="section-label">Gallery</p>
          <h1>Dining room moments and kitchen details.</h1>
        </section>
        <Gallery items={content.gallery} />
      </main>
      <Footer contact={content.contact} />
    </>
  );
}
