import React from "react";

const doctorInfo = [
  {
    icon: "graduation-cap",
    title: "Education",
    items: [
      "MBBS - Osmania Medical College, Hyderabad",
      "MS ENT - Andhra Medical College, Visakhapatnam",
      "DNB ENT - National Board of Examinations",
    ],
  },
  {
    icon: "briefcase",
    title: "Experience",
    items: [
      "6+ Years in ENT Surgery",
      "Senior ENT Consultant - Apollo Hospitals, Hyderabad",
      "Head of ENT Department - CARE Hospitals, Vijayawada",
    ],
  },
  {
    icon: "award",
    title: "Certifications",
    items: [
      "Board Certified ENT Specialist",
      "Fellow of Indian Association of Otolaryngologists",
      "Advanced Endoscopic Sinus Surgery Certified",
    ],
  },
  {
    icon: "stethoscope",
    title: "Specializations",
    items: [
      "Rhinoplasty & Nasal Surgery",
      "Endoscopic Sinus Surgery",
      "Hearing Loss & Cochlear Implants",
      "Voice Disorders & Laryngology",
    ],
  },
];

const Achievements = () => {
  const getIcon = (iconName) => {
    switch (iconName) {
      case "graduation-cap":
        return (
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
            <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
          </svg>
        );
      case "briefcase":
        return (
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
          </svg>
        );
      case "award":
        return (
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="8" r="7"></circle>
            <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
          </svg>
        );
      case "stethoscope":
        return (
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"></path>
            <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"></path>
            <circle cx="20" cy="10" r="2"></circle>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section id="doctor" className="section doctor-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Meet Your Doctor</h2>
          <p className="section-subtitle">
            Dr. Kavita Nair brings extensive expertise and compassionate care to
            every patient encounter
          </p>
        </div>

        <div className="doctor-grid">
          {doctorInfo.map((info, index) => (
            <div key={index} className="doctor-card">
              <div className="card-icon">{getIcon(info.icon)}</div>
              <h3 className="card-title">{info.title}</h3>
              <ul className="card-list">
                {info.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="about-doctor-section">
          <h3>About Dr. Kavita Nair</h3>
          <div className="about-content">
            <div className="career-journey">
              <h4>Career Journey & Motivation</h4>
              <p>
                Dr. Kavita Nair's journey in medicine began with a passion for
                helping patients overcome ENT-related challenges. After
                completing her medical education, she pursued advanced training
                in ENT surgery, driven by the desire to restore quality of life
                for those suffering from hearing loss, chronic sinus issues, and
                voice disorders. Her motivation stems from witnessing the
                transformative impact of successful ENT treatments on patients'
                lives.
              </p>
            </div>
            <div className="values-vision">
              <h4>Values, Ethics, and Vision</h4>
              <p>
                Integrity, compassion, and excellence form the cornerstone of
                Dr. Nair's practice. She believes in ethical medical practice
                guided by evidence-based treatments and patient-centered care.
                Her vision is to establish comprehensive ENT care accessible to
                communities across Telangana and Andhra Pradesh, focusing on
                preventive care and early intervention.
              </p>
            </div>
            <div className="treatment-philosophy">
              <h4>Patient-First Treatment Philosophy</h4>
              <p>
                Every patient is unique, and Dr. Nair's approach emphasizes
                personalized care plans that consider individual needs, cultural
                backgrounds, and lifestyle factors. She prioritizes patient
                education, ensuring informed decision-making and long-term
                health management.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
