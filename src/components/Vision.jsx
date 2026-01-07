import React, { useEffect, useRef } from "react";

const visionPoints = [
  {
    title: "Digital Health Innovation",
    description:
      "Leading telemedicine adoption across Telangana and Andhra Pradesh, making ENT care accessible to rural communities through advanced digital platforms.",
    icon: "digital",
  },
  {
    title: "Research Excellence",
    description:
      "Establishing a center of excellence for ENT research, focusing on regional health challenges and developing innovative treatment protocols.",
    icon: "research",
  },
  {
    title: "Medical Education",
    description:
      "Mentoring the next generation of ENT specialists through comprehensive training programs and knowledge sharing initiatives.",
    icon: "education",
  },
  {
    title: "Community Health Impact",
    description:
      "Expanding free screening camps and awareness programs to serve over 50,000 patients annually across South India.",
    icon: "community",
  },
  {
    title: "Technology Integration",
    description:
      "Implementing AI-assisted diagnostics and robotic surgery techniques to enhance precision and patient outcomes.",
    icon: "technology",
  },
  {
    title: "Global Collaboration",
    description:
      "Building partnerships with international medical institutions to bring world-class ENT care standards to Indian patients.",
    icon: "global",
  },
];

const Vision = () => {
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

  const getIcon = (iconType) => {
    switch (iconType) {
      case "digital":
        return (
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
            <line x1="8" y1="21" x2="16" y2="21"></line>
            <line x1="12" y1="17" x2="12" y2="21"></line>
          </svg>
        );
      case "research":
        return (
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
        );
      case "education":
        return (
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
            <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
          </svg>
        );
      case "community":
        return (
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
        );
      case "technology":
        return (
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
            <line x1="8" y1="21" x2="16" y2="21"></line>
            <line x1="12" y1="17" x2="12" y2="21"></line>
            <circle cx="7" cy="9" r="1"></circle>
            <circle cx="12" cy="9" r="1"></circle>
            <circle cx="17" cy="9" r="1"></circle>
            <circle cx="7" cy="13" r="1"></circle>
            <circle cx="12" cy="13" r="1"></circle>
            <circle cx="17" cy="13" r="1"></circle>
          </svg>
        );
      case "global":
        return (
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="2" y1="12" x2="22" y2="12"></line>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section
      id="vision"
      className="section vision-section"
      role="region"
      aria-labelledby="vision-heading"
    >
      <div className="container">
        <h2 id="vision-heading" className="section-title">
          Vision & Future Goals
        </h2>
        <p className="vision-intro">
          Committed to advancing ENT healthcare through innovation, education,
          and community service across India.
        </p>
        <div className="vision-gallery">
          {visionPoints.map((item, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              className="vision-card"
            >
              <div className="vision-icon">{getIcon(item.icon)}</div>
              <h3>{item.title}</h3>
              <p className="vision-description">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Vision;
