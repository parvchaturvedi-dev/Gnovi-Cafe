import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { saveReservation } from "../../lib/reservations";

gsap.registerPlugin(ScrollTrigger);

const Reservation = ({ contact, image }) => {
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".reservation-panel, .reservation-image", {
        y: 46,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="reservation-section section-pad" ref={sectionRef}>
      <div className="section-shell reservation-grid">
        <div className="reservation-panel">
          <p className="section-label">Reservations</p>
          <h2>Hold a table for a slower kind of evening.</h2>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const formData = new FormData(event.currentTarget);
              saveReservation({
                name: formData.get("name"),
                phone: formData.get("phone"),
                date: formData.get("date"),
                guests: formData.get("guests"),
                occasion: formData.get("occasion") || "General dining",
              });
              event.currentTarget.reset();
              setSubmitted(true);
            }}
          >
            <div className="form-row">
              <label>
                Name
                <input name="name" required type="text" />
              </label>
              <label>
                Phone
                <input name="phone" required type="tel" />
              </label>
            </div>
            <div className="form-row">
              <label>
                Date
                <input name="date" required type="date" />
              </label>
              <label>
                Guests
                <select name="guests" defaultValue="2">
                  {[1, 2, 3, 4, 5, 6].map((guest) => (
                    <option key={guest}>{guest}</option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              Occasion
              <input name="occasion" type="text" placeholder="Dinner, birthday, quiet lunch" />
            </label>
            <motion.button className="button-primary" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} type="submit">
              Request Reservation
            </motion.button>
            {submitted && <p className="form-note">Thank you. Our team will confirm your table shortly.</p>}
          </form>
          <p className="reservation-contact">Prefer to call? {contact.phone}</p>
        </div>
        <div className="reservation-image">
          <img src={image} alt="Gnovi Cafe interior table setting" />
        </div>
      </div>
    </section>
  );
};

export default Reservation;
