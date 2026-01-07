import React, { useEffect, useRef } from "react";

const specialties = [
  {
    title: "Ear Disorders Treatment",
    description:
      "Comprehensive diagnosis and treatment of ear infections, hearing loss, tinnitus, and balance disorders",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
        <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
        <line x1="12" y1="19" x2="12" y2="23"></line>
        <line x1="8" y1="23" x2="16" y2="23"></line>
      </svg>
    ),
  },
  {
    title: "Nose & Sinus Care",
    description:
      "Advanced treatment for nasal allergies, sinusitis, deviated septum, and endoscopic sinus surgery",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M12 2l3 3-3 3-3-3 3-3z"></path>
        <path d="M12 8l3 3-3 3-3-3 3-3z"></path>
        <path d="M12 14l3 3-3 3-3-3 3-3z"></path>
      </svg>
    ),
  },
  {
    title: "Throat & Voice Disorders",
    description:
      "Specialized care for throat infections, voice disorders, swallowing difficulties, and laryngology",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
        <polyline points="14,2 14,8 20,8"></polyline>
        <line x1="16" y1="13" x2="8" y2="13"></line>
        <line x1="16" y1="17" x2="8" y2="17"></line>
        <polyline points="10,9 9,9 8,10"></polyline>
      </svg>
    ),
  },
  {
    title: "Head & Neck Surgery",
    description:
      "Expert surgical interventions for thyroid disorders, salivary gland issues, and head/neck tumors",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="12" cy="12" r="10"></circle>
        <circle cx="12" cy="12" r="4"></circle>
        <line x1="4.93" y1="4.93" x2="9.17" y2="9.17"></line>
        <line x1="14.83" y1="14.83" x2="19.07" y2="19.07"></line>
        <line x1="14.83" y1="9.17" x2="18.36" y2="5.64"></line>
        <line x1="14.83" y1="9.17" x2="18.36" y2="5.64"></line>
      </svg>
    ),
  },
  {
    title: "Pediatric ENT",
    description:
      "Specialized care for children with ear infections, tonsillitis, adenoids, and speech development",
    icon: (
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
    ),
  },
  {
    title: "Allergy & Immunology",
    description:
      "Comprehensive allergy testing and immunotherapy for ENT-related allergic conditions",
    icon: (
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
    ),
  },
];

const Specialties = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    }, observerOptions);

    cardsRef.current.forEach((el, index) => {
      if (el) {
        el.style.opacity = "0";
        el.style.transform = "translateY(20px)";
        el.style.transition = `opacity 0.6s ease ${
          index * 0.1
        }s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
      }
    });

    return () => {
      cardsRef.current.forEach((el) => {
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  return (
    <section
      id="services"
      className="section specialties-section"
      role="region"
      aria-labelledby="services-heading"
    >
      <div className="container">
        <h2 id="services-heading" className="section-title">
          Medical Services & Expertise
        </h2>
        <div className="specialties-grid">
          {specialties.map((specialty, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              className="specialty-card"
              tabIndex="0"
              role="button"
              aria-label={`${specialty.title} service`}
            >
              <div className="specialty-icon">{specialty.icon}</div>
              <h3>{specialty.title}</h3>
              <p>{specialty.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specialties;
