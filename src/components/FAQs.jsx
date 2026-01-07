import React, { useState } from "react";

const faqs = [
  {
    question: "What insurance plans do you accept?",
    answer:
      "We accept most major insurance plans including CGHS, ESI, Star Health, Apollo Munich, and other major TPAs. We also accept cash payments and offer flexible payment options. Please contact our office to verify your specific plan coverage.",
  },
  {
    question: "How do I prepare for my first ENT appointment?",
    answer:
      "Please arrive 15 minutes early with your previous medical records, list of current medications, and any ENT-related symptoms you've been experiencing. For children, bring their vaccination records and any hearing/speech development concerns.",
  },
  {
    question: "Can I schedule same-day appointments?",
    answer:
      "Yes, we offer same-day appointments for urgent ENT concerns like severe ear pain, nosebleeds, or throat infections. Please call our office or use our online booking system to check availability. True emergencies should visit the nearest hospital.",
  },
  {
    question: "What is the cancellation policy?",
    answer:
      "We require 24-hour notice for appointment cancellations. Late cancellations or no-shows may be subject to a fee. You can cancel or reschedule through our online portal or by calling our office directly.",
  },
  {
    question: "Do you offer telemedicine consultations?",
    answer:
      "Yes, we offer video consultations and phone consultations through our secure patient portal. These are ideal for follow-up visits, medication reviews, and non-emergency consultations across Telangana and Andhra Pradesh.",
  },
];

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faqs"
      className="section faqs-section"
      role="region"
      aria-labelledby="faqs-heading"
    >
      <div className="container">
        <h2 id="faqs-heading" className="section-title">
          Frequently Asked Questions
        </h2>
        <div className="faqs-list" role="list">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="faq-item"
              role="listitem"
              aria-expanded={openIndex === index}
            >
              <button
                className="faq-question"
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
                onClick={() => toggleFAQ(index)}
              >
                <span>{faq.question}</span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
              {openIndex === index && (
                <div
                  className="faq-answer"
                  id={`faq-answer-${index}`}
                  role="region"
                >
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQs;
