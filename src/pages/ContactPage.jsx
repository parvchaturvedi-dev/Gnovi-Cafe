import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import { useSiteContent } from "../hooks/useSiteContent";

export default function ContactPage() {
  const { contact } = useSiteContent();

  return (
    <>
      <Navbar />
      <main className="inner-page contact-page">
        <section className="page-hero">
          <p className="section-label">Contact</p>
          <h1>Visit Gnovi Cafe.</h1>
        </section>
        <section className="section-shell contact-grid">
          <article>
            <h2>Reservations</h2>
            <p>{contact.phone}</p>
            <p>{contact.email}</p>
          </article>
          <article>
            <h2>Location</h2>
            <p>{contact.location}</p>
          </article>
          <article>
            <h2>Opening Hours</h2>
            {contact.hours?.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </article>
        </section>
      </main>
      <Footer contact={contact} />
    </>
  );
}
