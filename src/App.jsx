import React from "react";
import Navbar from "./components/Navbar";
import DashboardHome from "./components/DashboardHome";
import Achievements from "./components/Achievements";
import Specialties from "./components/Specialties";
import EmergencyBanner from "./components/EmergencyBanner";
import Locations from "./components/Locations";
import Treatments from "./components/Treatments";
import Research from "./components/Research";
import Vision from "./components/Vision";
import FAQs from "./components/FAQs";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AppointmentModal from "./components/AppointmentModal";
import Toast from "./components/Toast";
import { ToastProvider } from "./context/ToastContext";
import { ModalProvider } from "./context/ModalContext";
import "./App.css";

function App() {
  return (
    <ToastProvider>
      <ModalProvider>
        <div className="App">
          <Navbar />
          <main>
            <DashboardHome />
            <Achievements />
            <Specialties />
            <Locations />
            <Treatments />
            <Research />
            <Vision />
            <FAQs />
            <Testimonials />
            <Contact />
          </main>
          <Footer />
          <AppointmentModal />
          <Toast />
        </div>
      </ModalProvider>
    </ToastProvider>
  );
}

export default App;
