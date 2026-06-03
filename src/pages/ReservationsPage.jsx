import Navbar from "../components/Navbar/Navbar";
import Reservation from "../components/Reservation/Reservation";
import Footer from "../components/Footer/Footer";
import { useSiteContent } from "../hooks/useSiteContent";

export default function ReservationsPage() {
  const content = useSiteContent();

  return (
    <>
      <Navbar />
      <main className="inner-page">
        <section className="page-hero">
          <p className="section-label">Reservations</p>
          <h1>A table held with care.</h1>
        </section>
        <Reservation contact={content.contact} image={content.about.image} />
      </main>
      <Footer contact={content.contact} />
    </>
  );
}
