import React, { useContext } from "react";
import { useModal } from "../context/ModalContext";

const DashboardHome = () => {
  const { openModal } = useModal();

  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">Dr. Kavita Nair</h1>
          <p className="hero-subtitle">ENT Specialist</p>
          <p className="hero-description">
            Dr. Kavita Nair is a distinguished ENT Specialist with over 6+ years
            of experience in Ear, Nose, and Throat medicine. Holding MBBS from
            Osmania Medical College and MS ENT from Andhra Medical College, she
            is registered with the Telangana Medical Council (Registration No:
            TSMC-12345). As Senior ENT Consultant at Apollo Hospitals,
            Hyderabad, she specializes in endoscopic sinus surgery, pediatric
            ENT, and voice disorders. Her patient-first approach combines
            cutting-edge medical technology with personalized treatment plans
            tailored to your unique needs.
          </p>

          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">6+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">5000+</div>
              <div className="stat-label">Patients Treated</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">25+</div>
              <div className="stat-label">Awards & Honors</div>
            </div>
          </div>

          <div className="hero-buttons">
            <button
              className="btn-primary"
              onClick={() => openModal && openModal()}
            >
              Book Appointment
            </button>
            <button
              className="btn-secondary"
              onClick={() =>
                document
                  .getElementById("contact")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              Contact Now
            </button>
          </div>
        </div>

        <div className="hero-image">
          <div className="doctor-image">
            <img
              src="https://t4.ftcdn.net/jpg/06/47/16/29/360_F_647162966_SFu8GP6awkeW0OnFnAxPjiGXSoeme4ht.jpg"
              alt="Dr. Kavita Nair"
              className="doctor-photo"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardHome;
