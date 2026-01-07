import React from "react";
import { useModal } from "../context/ModalContext";

const EmergencyBanner = () => {
  const { openModal } = useModal();

  return (
    <section className="emergency-banner">
      <div className="container">
        <div className="emergency-content">
          <div className="emergency-icon">
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
              <line x1="12" y1="9" x2="12" y2="13"></line>
              <line x1="12" y1="17" x2="12.01" y2="17"></line>
            </svg>
          </div>
          <div className="emergency-text">
            <h3>Emergency ENT Care</h3>
            <p>
              24/7 emergency ENT care available. Don't wait - get immediate
              assistance for ear, nose, and throat emergencies.
            </p>
          </div>
          <button
            className="emergency-btn"
            onClick={() => openModal && openModal()}
          >
            Call Emergency
          </button>
        </div>
      </div>
    </section>
  );
};

export default EmergencyBanner;
