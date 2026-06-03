import { useMemo, useState } from "react";
import { Navigate } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import { fallbackContent } from "../data/fallbackContent";
import { getReservations, isAdminLoggedIn, setAdminLoggedIn } from "../lib/reservations";

const DEMO_USER = "admin";
const DEMO_PASSWORD = "admin123";

export default function LoginPage() {
  const [loggedIn, setLoggedIn] = useState(isAdminLoggedIn());
  const [error, setError] = useState("");
  const [reservations, setReservations] = useState(() => getReservations());
  const contact = fallbackContent.contact;

  const hasReservations = reservations.length > 0;
  const upcomingReservations = useMemo(
    () =>
      [...reservations].sort((first, second) => {
        return new Date(first.date || first.createdAt) - new Date(second.date || second.createdAt);
      }),
    [reservations],
  );

  if (loggedIn && window.location.pathname === "/admin") {
    return <Navigate to="/login" replace />;
  }

  const handleLogin = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    if (formData.get("username") === DEMO_USER && formData.get("password") === DEMO_PASSWORD) {
      setAdminLoggedIn(true);
      setReservations(getReservations());
      setLoggedIn(true);
      setError("");
      return;
    }

    setError("Invalid demo credentials. Use admin and admin123.");
  };

  const logout = () => {
    setAdminLoggedIn(false);
    setLoggedIn(false);
  };

  return (
    <>
      <Navbar />
      <main className="inner-page login-page">
        <section className="page-hero login-hero">
          <p className="section-label">Admin</p>
          <h1>Reservation desk.</h1>
        </section>

        {!loggedIn ? (
          <section className="section-shell login-grid">
            <div className="login-copy">
              <p className="section-label">Demo Access</p>
              <h2>Manage incoming table requests.</h2>
              <p>
                This is a client demo admin screen. Use the seeded credentials below to view
                reservations submitted from the website booking form.
              </p>
              <div className="credential-note">
                <span>Username: admin</span>
                <span>Password: admin123</span>
              </div>
            </div>
            <form className="login-panel" onSubmit={handleLogin}>
              <label>
                Username
                <input autoComplete="username" name="username" required type="text" />
              </label>
              <label>
                Password
                <input autoComplete="current-password" name="password" required type="password" />
              </label>
              <button className="button-primary" type="submit">
                Login
              </button>
              {error && <p className="form-note">{error}</p>}
            </form>
          </section>
        ) : (
          <section className="section-shell admin-panel">
            <div className="admin-heading">
              <div>
                <p className="section-label">Reservations</p>
                <h2>Guest requests.</h2>
              </div>
              <button className="button-secondary" type="button" onClick={logout}>
                Logout
              </button>
            </div>

            {hasReservations ? (
              <div className="reservation-list">
                {upcomingReservations.map((reservation) => (
                  <article className="reservation-row" key={reservation.id}>
                    <div>
                      <span>{reservation.status}</span>
                      <h3>{reservation.name}</h3>
                      <p>{reservation.occasion}</p>
                    </div>
                    <div>
                      <strong>{reservation.date || "Date pending"}</strong>
                      <p>{reservation.guests} guests</p>
                    </div>
                    <a href={`tel:${reservation.phone}`}>{reservation.phone}</a>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <h3>No reservations yet.</h3>
                <p>Submit a request from the reservation form and it will appear here instantly.</p>
              </div>
            )}
          </section>
        )}
      </main>
      <Footer contact={contact} />
    </>
  );
}
