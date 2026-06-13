import { useState, useEffect } from "react";

import "./App.css";

// sb_publishable_R0m4vPKzG3jXnzG-c3ffCw_jQ5zW26Y - Publishable key
// https://hrmcwmbxigeqsydasruz.supabase.co/rest/v1/ - API URL

import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Stats from "./components/Stats";
import Booking from "./components/Booking";
import Footer from "./components/Footer";
import Masters from "./components/Masters";

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 500);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 500);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <Header onOpenBooking={() => setIsBookingOpen(true)} />

      <Hero onOpenBooking={() => setIsBookingOpen(true)} />

      <Services />
      <Stats />
      <Masters onOpenBooking={() => setIsBookingOpen(true)} />

      {/* Телефон */}
      {isMobile && <Booking />}

      {/* ПК и ноутбук */}
      {!isMobile && isBookingOpen && (
        <Booking onClose={() => setIsBookingOpen(false)} />
      )}

      <Footer />
    </>
  );
}

export default App;