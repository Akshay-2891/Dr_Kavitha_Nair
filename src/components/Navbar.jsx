import React, { useState, useEffect } from "react";
import { useModal } from "../context/ModalContext";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { openModal } = useModal();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
    closeMenu();
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="nav-container">
        <div className="logo">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
            <path d="M2 17l10 5 10-5"></path>
            <path d="M2 12l10 5 10-5"></path>
          </svg>
          <span>Dr. Kavita Nair</span>
        </div>
        <button
          className={`nav-toggle ${isMenuOpen ? "active" : ""}`}
          aria-label="Toggle navigation"
          aria-expanded={isMenuOpen}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <ul className={`nav-menu ${isMenuOpen ? "active" : ""}`}>
          <li>
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, "#home")}
              aria-label="Go to home section"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#doctor"
              onClick={(e) => handleLinkClick(e, "#doctor")}
              aria-label="Go to doctor section"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#services"
              onClick={(e) => handleLinkClick(e, "#services")}
              aria-label="Go to services section"
            >
              Services
            </a>
          </li>
          <li>
            <a
              href="#clinic"
              onClick={(e) => handleLinkClick(e, "#clinic")}
              aria-label="Go to clinic section"
            >
              Clinic
            </a>
          </li>
          <li>
            <a
              href="#pricing"
              onClick={(e) => handleLinkClick(e, "#pricing")}
              aria-label="Go to pricing section"
            >
              Pricing
            </a>
          </li>
          <li>
            <a
              href="#research"
              onClick={(e) => handleLinkClick(e, "#research")}
              aria-label="Go to research section"
            >
              Research
            </a>
          </li>
          <li>
            <a
              href="#vision"
              onClick={(e) => handleLinkClick(e, "#vision")}
              aria-label="Go to vision section"
            >
              Vision
            </a>
          </li>
          <li>
            <a
              href="#faqs"
              onClick={(e) => handleLinkClick(e, "#faqs")}
              aria-label="Go to faqs section"
            >
              FAQs
            </a>
          </li>
          <li>
            <a
              href="#testimonials"
              onClick={(e) => handleLinkClick(e, "#testimonials")}
              aria-label="Go to testimonials section"
            >
              Testimonials
            </a>
          </li>
          <li>
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, "#contact")}
              aria-label="Go to contact section"
            >
              Contact
            </a>
          </li>
          <li>
            <button
              className="cta-button"
              onClick={() => openModal && openModal()}
              aria-label="Book an appointment"
            >
              Book Appointment
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
