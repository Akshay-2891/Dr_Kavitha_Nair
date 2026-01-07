import React, { useState, useEffect } from 'react';
import { useModal } from '../context/ModalContext';
import { useToast } from '../context/ToastContext';

const AppointmentModal = () => {
  const { isOpen, consultationType, closeModal } = useModal();
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    type: '',
    date: '',
    time: '',
    name: '',
    email: '',
    phone: '',
    reason: ''
  });

  useEffect(() => {
    if (isOpen) {
      // Set minimum date to today
      const today = new Date().toISOString().split('T')[0];
      const dateInput = document.getElementById('appointment-date');
      if (dateInput) {
        dateInput.setAttribute('min', today);
      }

      // Set consultation type if provided
      if (consultationType) {
        const typeMap = {
          'video': 'video',
          'call': 'phone',
          'chat': 'phone'
        };
        setFormData(prev => ({
          ...prev,
          type: typeMap[consultationType] || ''
        }));
      }

      // Focus first input
      setTimeout(() => {
        const firstInput = document.querySelector('#appointment-modal input, #appointment-modal select');
        if (firstInput) firstInput.focus();
      }, 100);
    } else {
      // Reset form when modal closes
      setFormData({
        type: '',
        date: '',
        time: '',
        name: '',
        email: '',
        phone: '',
        reason: ''
      });
    }
  }, [isOpen, consultationType]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate form
    if (!formData.type || !formData.date || !formData.time ||
      !formData.name || !formData.email || !formData.phone) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    // Simulate API call
    setTimeout(() => {
      showToast('Appointment booked successfully! We will confirm via email shortly.', 'success');
      closeModal();
    }, 500);
  };

  if (!isOpen) return null;

  return (
    <div
      id="appointment-modal"
      className="modal"
      role="dialog"
      aria-labelledby="modal-title"
      aria-hidden="false"
      onClick={(e) => {
        if (e.target.id === 'appointment-modal') {
          closeModal();
        }
      }}
    >
      <div className="modal-content">
        <button
          className="modal-close"
          aria-label="Close appointment booking modal"
          onClick={closeModal}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
        <h2 id="modal-title">Book an Appointment</h2>
        <form id="appointment-form" aria-label="Appointment booking form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="appointment-type">Consultation Type <span aria-label="required">*</span></label>
            <select
              id="appointment-type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
              aria-required="true"
            >
              <option value="">Select type</option>
              <option value="in-person">In-Person Visit</option>
              <option value="video">Video Consultation</option>
              <option value="phone">Phone Consultation</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="appointment-date">Preferred Date <span aria-label="required">*</span></label>
            <input
              type="date"
              id="appointment-date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              aria-required="true"
            />
          </div>
          <div className="form-group">
            <label htmlFor="appointment-time">Preferred Time <span aria-label="required">*</span></label>
            <select
              id="appointment-time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
              aria-required="true"
            >
              <option value="">Select time</option>
              <option value="09:00">9:00 AM</option>
              <option value="10:00">10:00 AM</option>
              <option value="11:00">11:00 AM</option>
              <option value="14:00">2:00 PM</option>
              <option value="15:00">3:00 PM</option>
              <option value="16:00">4:00 PM</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="patient-name">Your Name <span aria-label="required">*</span></label>
            <input
              type="text"
              id="patient-name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              aria-required="true"
            />
          </div>
          <div className="form-group">
            <label htmlFor="patient-email">Email <span aria-label="required">*</span></label>
            <input
              type="email"
              id="patient-email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              aria-required="true"
            />
          </div>
          <div className="form-group">
            <label htmlFor="patient-phone">Phone <span aria-label="required">*</span></label>
            <input
              type="tel"
              id="patient-phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              aria-required="true"
            />
          </div>
          <div className="form-group">
            <label htmlFor="appointment-reason">Reason for Visit</label>
            <textarea
              id="appointment-reason"
              name="reason"
              rows="3"
              value={formData.reason}
              onChange={handleChange}
              placeholder="Brief description of your concern"
            ></textarea>
          </div>
          <button type="submit" className="submit-btn">Confirm Booking</button>
        </form>
      </div>
    </div>
  );
};

export default AppointmentModal;

