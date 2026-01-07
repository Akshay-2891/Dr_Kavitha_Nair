import React from "react";
import { useModal } from "../context/ModalContext";

const pricingPackages = [
  {
    name: "Basic ENT Consultation",
    price: "₹500",
    duration: "30 minutes",
    features: [
      "Initial ENT assessment",
      "Basic ear/nose/throat examination",
      "Hearing screening",
      "Health recommendations",
      "Follow-up email support",
    ],
    popular: false,
  },
  {
    name: "Comprehensive ENT Check-up",
    price: "₹1200",
    duration: "60 minutes",
    features: [
      "Complete ENT evaluation",
      "Endoscopic examination",
      "Audiometry testing",
      "Allergy assessment",
      "Personalized treatment plan",
      "3-month follow-up consultation",
    ],
    popular: true,
  },
  {
    name: "Advanced ENT Assessment",
    price: "₹2000",
    duration: "90 minutes",
    features: [
      "Full ENT workup",
      "Advanced endoscopy",
      "Hearing aid evaluation",
      "Voice analysis",
      "Surgical consultation",
      "6-month comprehensive follow-up",
      "Emergency hotline access",
    ],
    popular: false,
  },
];

const Treatments = () => {
  const { openModal } = useModal();

  return (
    <section id="pricing" className="section pricing-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Consultation Fees & Packages</h2>
          <p className="section-subtitle">
            Choose the right consultation package for your ENT health needs
          </p>
        </div>

        <div className="pricing-grid">
          {pricingPackages.map((pkg, index) => (
            <div
              key={index}
              className={`pricing-card ${pkg.popular ? "popular" : ""}`}
            >
              {pkg.popular && <div className="popular-badge">Most Popular</div>}

              <div className="pricing-header">
                <h3>{pkg.name}</h3>
                <div className="price">
                  <span className="amount">{pkg.price}</span>
                  <span className="duration">{pkg.duration}</span>
                </div>
              </div>

              <ul className="pricing-features">
                {pkg.features.map((feature, i) => (
                  <li key={i}>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className="pricing-btn"
                onClick={() => openModal && openModal()}
              >
                Book Consultation
              </button>
            </div>
          ))}
        </div>

        <div className="consultation-types">
          <h3>Consultation Types</h3>
          <div className="types-grid">
            <div className="type-card">
              <div className="type-icon">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </div>
              <h4>OPD Consultation</h4>
              <p>
                In-person consultations at our clinics in Hyderabad and
                Vijayawada for comprehensive ENT care.
              </p>
            </div>
            <div className="type-card">
              <div className="type-icon">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                  <line x1="8" y1="21" x2="16" y2="21"></line>
                  <line x1="12" y1="17" x2="12" y2="21"></line>
                </svg>
              </div>
              <h4>Online Consultation</h4>
              <p>
                Virtual consultations via video call for follow-ups, medication
                reviews, and remote ENT care.
              </p>
            </div>
            <div className="type-card">
              <div className="type-icon">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                  <line x1="12" y1="9" x2="12" y2="13"></line>
                  <line x1="12" y1="17" x2="12.01" y2="17"></line>
                </svg>
              </div>
              <h4>Emergency Care</h4>
              <p>
                24/7 emergency ENT services for acute conditions like severe
                infections, injuries, or breathing difficulties.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Treatments;
