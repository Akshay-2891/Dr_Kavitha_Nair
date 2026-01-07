import React, { useState, useEffect } from "react";

const testimonials = [
  {
    text: "Dr. Nair's expertise in treating my chronic sinusitis was exceptional. Her endoscopic surgery gave me relief I've been seeking for years. Highly recommend her compassionate care.",
    author: "Rajesh Kumar",
    since: "Patient since 2020",
  },
  {
    text: "The online consultation option made it so convenient to get expert ENT advice for my daughter's ear infection. Dr. Nair is knowledgeable and takes time to explain everything clearly.",
    author: "Priya Sharma",
    since: "Patient since 2021",
  },
  {
    text: "After my vocal cord surgery, Dr. Nair's rehabilitation program was outstanding. I'm back to my singing career thanks to her guidance and expertise.",
    author: "Arun Patel",
    since: "Patient since 2019",
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || testimonials.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const goToTestimonial = (index) => {
    setCurrentIndex(index);
  };

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section
      id="testimonials"
      className="section testimonials-section"
      role="region"
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <h2 id="testimonials-heading" className="section-title">
          Patient Testimonials
        </h2>
        <div
          className="testimonials-carousel"
          role="region"
          aria-label="Patient testimonials carousel"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <button
            className="carousel-btn prev"
            aria-label="Previous testimonial"
            onClick={prevTestimonial}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
          <div className="testimonials-track">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`testimonial-card ${
                  index === currentIndex ? "active" : ""
                }`}
              >
                <div className="stars" role="img" aria-label="5 out of 5 stars">
                  <span>★★★★★</span>
                </div>
                <p className="testimonial-text">{testimonial.text}</p>
                <div className="testimonial-author">
                  <strong>{testimonial.author}</strong>
                  <span>{testimonial.since}</span>
                </div>
              </div>
            ))}
          </div>
          <button
            className="carousel-btn next"
            aria-label="Next testimonial"
            onClick={nextTestimonial}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
          <div
            className="carousel-indicators"
            role="tablist"
            aria-label="Testimonial indicators"
          >
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`indicator ${
                  index === currentIndex ? "active" : ""
                }`}
                role="tab"
                aria-label={`Go to testimonial ${index + 1}`}
                aria-selected={index === currentIndex}
                onClick={() => goToTestimonial(index)}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
