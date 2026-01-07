import React, { useEffect, useRef } from "react";

const research = [
  {
    title: "Endoscopic Sinus Surgery Outcomes in Chronic Sinusitis",
    journal: "Indian Journal of Otolaryngology, 2022",
    abstract:
      "Comprehensive analysis of endoscopic approaches in managing chronic sinusitis with long-term follow-up data.",
    link: "#",
  },
  {
    title: "Pediatric ENT Disorders: Early Intervention Strategies",
    journal: "Journal of Pediatric ENT, 2021",
    abstract:
      "Evidence-based approaches to managing common ENT conditions in pediatric populations across Telangana region.",
    link: "#",
  },
  {
    title: "Voice Disorders Management in Professional Singers",
    journal: "Laryngology Today, 2020",
    abstract:
      "Clinical outcomes study of voice rehabilitation programs and surgical interventions for vocal professionals.",
    link: "#",
  },
];

const achievements = [
  {
    title: "Best ENT Specialist Award",
    organization: "Telangana Medical Council, 2023",
    description:
      "Recognized for excellence in ENT care and patient outcomes in Telangana region.",
    type: "award",
  },
  {
    title: "Life-Saving Emergency Intervention",
    organization: "Apollo Hospitals, Hyderabad",
    description:
      "Successfully managed acute airway obstruction in pediatric patient, preventing life-threatening complications.",
    type: "case",
  },
  {
    title: "Excellence in Medical Education",
    organization: "NTR University of Health Sciences",
    description:
      "Awarded for outstanding contribution to ENT education and training of medical students.",
    type: "recognition",
  },
  {
    title: "Complex Cochlear Implant Surgery",
    organization: "CARE Hospitals, Hyderabad",
    description:
      "Performed successful bilateral cochlear implantation for congenital hearing loss, restoring hearing in a 3-year-old child.",
    type: "case",
  },
  {
    title: "Research Excellence Award",
    organization: "Association of Otolaryngologists of India",
    description:
      "Honored for groundbreaking research in endoscopic sinus surgery techniques.",
    type: "award",
  },
  {
    title: "Community Health Impact",
    organization: "Government of Andhra Pradesh",
    description:
      "Led free ENT screening camps serving over 5,000 patients in rural Andhra Pradesh districts.",
    type: "impact",
  },
];

const Research = () => {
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
      id="research"
      className="section research-section"
      role="region"
      aria-labelledby="research-heading"
    >
      <div className="container">
        <h2 id="research-heading" className="section-title">
          Research & Publications
        </h2>
        <div className="research-gallery">
          {research.map((item, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              className="research-card"
            >
              <div className="research-icon">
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
              </div>
              <h3>{item.title}</h3>
              <p className="research-journal">{item.journal}</p>
              <p className="research-abstract">{item.abstract}</p>
              <a
                href={item.link}
                className="research-link"
                aria-label={`Read full publication: ${item.title}`}
              >
                Read Publication →
              </a>
            </div>
          ))}
        </div>

        <h2
          id="achievements-heading"
          className="section-title achievements-title"
        >
          Achievements & Recognition
        </h2>
        <div className="achievements-gallery">
          {achievements.map((item, index) => (
            <div
              key={`achievement-${index}`}
              ref={(el) => (cardsRef.current[research.length + index] = el)}
              className={`achievement-card achievement-${item.type}`}
            >
              <div className="achievement-icon">
                {item.type === "award" && (
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <circle cx="12" cy="8" r="7"></circle>
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                  </svg>
                )}
                {item.type === "case" && (
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
                  </svg>
                )}
                {item.type === "recognition" && (
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                )}
                {item.type === "impact" && (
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
                )}
              </div>
              <h3>{item.title}</h3>
              <p className="achievement-organization">{item.organization}</p>
              <p className="achievement-description">{item.description}</p>
              <span
                className={`achievement-type achievement-type-${item.type}`}
              >
                {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Research;
