import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaGraduationCap,
  FaPaperPlane,
  FaCheckCircle,
  FaCopy,
  FaGithub,
  FaLinkedin
} from 'react-icons/fa';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';
import { portfolioData } from '../data/portfolioData';
import { fadeInUp, staggerContainer } from '../utils/motionVariants';
import '../styles/contact.css';

const Contact = () => {
  const { personal, contact } = portfolioData;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    error: '',
    loading: false
  });

  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formStatus.error) {
      setFormStatus((prev) => ({ ...prev, error: '' }));
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contact.email).then(() => {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Client-side Validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormStatus({
        submitted: false,
        error: 'Please fill out all required fields before submitting.',
        loading: false
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormStatus({
        submitted: false,
        error: 'Please provide a valid email address.',
        loading: false
      });
      return;
    }

    setFormStatus({ submitted: false, error: '', loading: true });

    // Open native email client pre-filled with the message as honest delivery
    setTimeout(() => {
      const subjectEncoded = encodeURIComponent(formData.subject || `Inquiry from ${formData.name}`);
      const bodyEncoded = encodeURIComponent(
        `Hi Prajwal,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}\n\nSent from Portfolio Website.`
      );
      
      window.open(`mailto:${contact.email}?subject=${subjectEncoded}&body=${bodyEncoded}`, '_blank');

      setFormStatus({
        submitted: true,
        error: '',
        loading: false
      });

      // Clear form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 600);
  };

  return (
    <section id="contact" className="section-wrapper contact-section">
      <div className="container">
        <SectionHeading
          badge="Direct Communication"
          title="Get In"
          highlight="Touch"
          subtitle="Interested in hiring, discussing software projects, or collaborating? Reach out through the form or via direct channels."
        />

        <div className="contact-layout-grid">
          {/* Left Column: Direct Info & Social Profiles */}
          <motion.div
            className="contact-info-col"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            <GlassCard glowColor="cyan" className="contact-info-card">
              <h3 className="contact-col-heading">Contact Details & Status</h3>
              <p className="contact-col-lead">
                I am actively seeking software development and Java full stack roles. I welcome opportunities to contribute to engineering teams.
              </p>

              {/* Status Banner */}
              <div className="contact-status-box">
                <span className="contact-status-dot" />
                <div>
                  <h4 className="status-box-title">Availability</h4>
                  <p className="status-box-desc">{contact.availability}</p>
                </div>
              </div>

              {/* Detail Items */}
              <div className="contact-details-stack">
                <div className="contact-detail-item">
                  <div className="detail-icon"><FaEnvelope /></div>
                  <div className="detail-meta">
                    <span className="detail-label">Direct Email</span>
                    <a href={`mailto:${contact.email}`} className="detail-value email-link">
                      {contact.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    className="copy-email-btn"
                    onClick={handleCopyEmail}
                    title="Copy Email Address"
                    aria-label="Copy Email"
                  >
                    {copiedEmail ? <FaCheckCircle className="copy-check" /> : <FaCopy />}
                  </button>
                </div>

                <div className="contact-detail-item">
                  <div className="detail-icon"><FaMapMarkerAlt /></div>
                  <div className="detail-meta">
                    <span className="detail-label">Location</span>
                    <span className="detail-value">{contact.location}</span>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <div className="detail-icon"><FaGraduationCap /></div>
                  <div className="detail-meta">
                    <span className="detail-label">University</span>
                    <span className="detail-value">{contact.university}</span>
                  </div>
                </div>
              </div>

              {/* Social Channels Row */}
              <div className="contact-socials-wrapper">
                <h4 className="socials-lead-title">Professional Networks</h4>
                <div className="contact-social-icons">
                  <a
                    href={personal.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-tile"
                    aria-label="GitHub Profile"
                  >
                    <FaGithub />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={personal.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-tile"
                    aria-label="LinkedIn Profile"
                  >
                    <FaLinkedin />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={personal.socials.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-tile"
                    aria-label="LeetCode Profile"
                  >
                    <SiLeetcode />
                    <span>LeetCode</span>
                  </a>
                  <a
                    href={personal.socials.hackerrank}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-tile"
                    aria-label="HackerRank Profile"
                  >
                    <SiHackerrank />
                    <span>HackerRank</span>
                  </a>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Right Column: Interactive Form */}
          <motion.div
            className="contact-form-col"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            <GlassCard glowColor="purple" className="contact-form-card">
              <h3 className="form-card-title">Send a Direct Message</h3>
              <p className="form-card-subtitle">
                Fill out the fields below to initiate a conversation or proposal.
              </p>

              {formStatus.submitted && (
                <div className="form-alert success">
                  <FaCheckCircle className="alert-icon" />
                  <div>
                    <strong>Message Prepared & Dispatched!</strong>
                    <p>Your mail client has been opened. You can also reach me directly at {contact.email}.</p>
                  </div>
                </div>
              )}

              {formStatus.error && (
                <div className="form-alert error">
                  <span>{formStatus.error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="futuristic-contact-form" noValidate>
                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">
                      Your Name <span className="req-star">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. John Doe"
                      className="form-input"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      Email Address <span className="req-star">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. john@example.com"
                      className="form-input"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject" className="form-label">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="e.g. Full Stack Developer Opportunity / Project Inquiry"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    Message Content <span className="req-star">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Describe your inquiry, role requirements, or project details..."
                    className="form-textarea"
                    required
                  />
                </div>

                <div className="form-submit-row">
                  <Button
                    variant="primary"
                    size="lg"
                    icon={<FaPaperPlane />}
                    iconPosition="right"
                    onClick={handleSubmit}
                  >
                    {formStatus.loading ? 'Preparing Mail...' : 'Send Message'}
                  </Button>
                  <span className="privacy-note">
                    Respects data privacy &bull; No marketing spam
                  </span>
                </div>
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

