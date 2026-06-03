import { AnimatePresence, motion } from "motion/react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";

import Home from "./pages/Home";
import MenuPage from "./pages/MenuPage";
import GalleryPage from "./pages/GalleryPage";
import ReservationsPage from "./pages/ReservationsPage";
import ContactPage from "./pages/ContactPage";
import LoginPage from "./pages/LoginPage";
import { useLenis } from "./hooks/useLenis";
import logo from "./assets/logo-navbar.png";

function PageTransition() {
  return (
    <motion.div
      className="page-transition"
      initial={{ y: "100%" }}
      animate={{ y: "-100%" }}
      exit={{ y: 0 }}
      transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
    >
      <img className="transition-logo" src={logo} alt="Gnovi Cafe" />
    </motion.div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  useLenis();

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/reservations" element={<ReservationsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
      <AnimatePresence mode="wait">
        <PageTransition key={location.pathname} />
      </AnimatePresence>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}

export default App;
