import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaGraduationCap,
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
  FaCopy,
  FaGithub,
  FaLinkedin,
  FaCode,
  FaExternalLinkAlt,
  FaInfoCircle,
  FaChevronDown,
  FaChevronUp
} from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';
import { portfolioData } from '../data/portfolioData';
import { validateContactForm, sendContactMessage, SERVICE_CONFIG } from '../services/contactService';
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

  const [fieldErrors, setFieldErrors] = useState({});
  const [submissionStatus, setSubmissionStatus] = useState({
    status: 'idle', // 'idle' | 'loading' | 'success' | 'error'
    message: '',
    mailtoUrl: ''
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showIntegrationGuide, setShowIntegrationGuide] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear individual field error as user types
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }

    if (submissionStatus.status === 'error') {
      setSubmissionStatus({ status: 'idle', message: '', mailtoUrl: '' });
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contact.email).then(() => {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Frontend validation
    const { isValid, errors } = validateContactForm(formData);
    if (!isValid) {
      setFieldErrors(errors);
      setSubmissionStatus({
        status: 'error',
        message: 'Please review and fix the highlighted fields below.',
        mailtoUrl: ''
      });
      return;
    }

    setFieldErrors({});
    setSubmissionStatus({ status: 'loading', message: 'Preparing your message...', mailtoUrl: '' });

    try {
      // 2. Dispatch via contact service (Honest handling)
      const result = await sendContactMessage(formData, contact.email);

      if (result.success) {
        if (result.mode === 'mailto') {
          // Open mail client with pre-filled details
          window.location.href = result.mailtoUrl;

          setSubmissionStatus({
            status: 'success',
            message: `Your draft message has been prepared! Your default email client was opened to send it directly to ${contact.email}.`,
            mailtoUrl: result.mailtoUrl
          });
        } else {
          setSubmissionStatus({
            status: 'success',
            message: 'Your message was successfully delivered through the configured service!',
            mailtoUrl: ''
          });
        }

        // Reset form inputs upon success
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
      }
    } catch (err) {
      setSubmissionStatus({
        status: 'error',
        message: err.message || 'An error occurred while preparing your message. Please reach out directly via email.',
        mailtoUrl: ''
      });
    }
  };

  return (
    <section id="contact" className="section-wrapper contact-section">
      {/* Background Animated Ambient Glow Orbs */}
      <div className="contact-ambient-glow orb-left" aria-hidden="true" />
      <div className="contact-ambient-glow orb-right" aria-hidden="true" />

      <div className="container contact-container">
        <SectionHeading
          badge="Direct Communication"
          title="Let's Build Something"
          highlight="Amazing Together."
          subtitle="I'm always interested in connecting with developers, recruiters and people working on interesting technology."
        />

        <div className="contact-layout-grid">
          {/* ================================================================
              Left Column: Direct Contact Info, Email, GitHub & LinkedIn
              ================================================================ */}
          <motion.div
            className="contact-info-col"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            <GlassCard glowColor="cyan" className="contact-info-card">
              <div className="info-card-top">
                <span className="contact-channel-badge">Verified Channels</span>
                <h3 className="contact-col-heading">Connect With Me</h3>
                <p className="contact-col-lead">
                  Whether you have an engineering role opening, a project collaboration idea, or want to talk tech, feel free to get in touch.
                </p>
              </div>

              {/* Status Banner */}
              <div className="contact-status-box">
                <span className="contact-status-dot" />
                <div className="status-box-content">
                  <h4 className="status-box-title">Current Status</h4>
                  <p className="status-box-desc">{contact.availability}</p>
                </div>
              </div>

              {/* Verified Direct Channels */}
              <div className="contact-details-stack">
                {/* 1. Direct Email Address */}
                <div className="contact-detail-item">
                  <div className="detail-icon email-theme">
                    <FaEnvelope />
                  </div>
                  <div className="detail-meta">
                    <span className="detail-label">Email Address</span>
                    <a
                      href={`mailto:${contact.email}`}
                      className="detail-value email-link"
                      title="Send email directly"
                    >
                      {contact.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    className="copy-email-btn"
                    onClick={handleCopyEmail}
                    title={copiedEmail ? 'Email Copied!' : 'Copy Email Address'}
                    aria-label="Copy Email"
                  >
                    {copiedEmail ? <FaCheckCircle className="copy-check" /> : <FaCopy />}
                  </button>
                </div>

                {/* 2. GitHub Profile */}
                <a
                  href={personal.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-detail-item social-link-item"
                >
                  <div className="detail-icon github-theme">
                    <FaGithub />
                  </div>
                  <div className="detail-meta">
                    <span className="detail-label">GitHub Repository</span>
                    <span className="detail-value">github.com/Prajwal-S-45</span>
                  </div>
                  <span className="external-link-arrow">
                    <FaExternalLinkAlt />
                  </span>
                </a>

                {/* 3. LinkedIn Profile */}
                <a
                  href={personal.socials.linkedin || "https://linkedin.com/in/"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-detail-item social-link-item"
                >
                  <div className="detail-icon linkedin-theme">
                    <FaLinkedin />
                  </div>
                  <div className="detail-meta">
                    <span className="detail-label">LinkedIn Network</span>
                    <span className="detail-value">linkedin.com/in/prajwal-angadi-45ps</span>
                  </div>
                  <span className="external-link-arrow">
                    <FaExternalLinkAlt />
                  </span>
                </a>

                {/* Location & University */}
                <div className="contact-detail-item info-neutral">
                  <div className="detail-icon loc-theme">
                    <FaMapMarkerAlt />
                  </div>
                  <div className="detail-meta">
                    <span className="detail-label">Location</span>
                    <span className="detail-value">{contact.location}</span>
                  </div>
                </div>
              </div>

              {/* Developer Integration Toggle Note */}
              <div className="service-doc-accordion">
                <button
                  type="button"
                  className="doc-accordion-toggle"
                  onClick={() => setShowIntegrationGuide(!showIntegrationGuide)}
                >
                  <span className="doc-toggle-title">
                    <FaCode /> Backend Form Integration Details
                  </span>
                  {showIntegrationGuide ? <FaChevronUp /> : <FaChevronDown />}
                </button>

                <AnimatePresence>
                  {showIntegrationGuide && (
                    <motion.div
                      className="doc-accordion-content"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="doc-content-text">
                        <strong>Honest Architecture Notice:</strong> By default, this form runs client-side validation and generates a pre-formatted <code>mailto:</code> draft directly to <code>{contact.email}</code>. No unconfigured backend is simulated.
                      </p>
                      <p className="doc-content-text">
                        To connect an automated inbox handler (EmailJS, Formspree, Web3Forms, or custom Java Spring Boot API), simply update <code>src/services/contactService.js</code>.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </GlassCard>
          </motion.div>

          {/* ================================================================
              Right Column: Interactive Glassmorphism Form
              ================================================================ */}
          <motion.div
            className="contact-form-col"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            <GlassCard glowColor="purple" className="contact-form-card">
              <div className="form-card-header">
                <h3 className="form-card-title">Send a Direct Message</h3>
                <p className="form-card-subtitle">
                  Fill in your details below. I usually respond within 24 to 48 hours.
                </p>
              </div>

              {/* Success Notification Alert */}
              <AnimatePresence>
                {submissionStatus.status === 'success' && (
                  <motion.div
                    className="form-alert-banner success"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <FaCheckCircle className="alert-banner-icon" />
                    <div className="alert-banner-content">
                      <strong className="alert-banner-title">Message Prepared Successfully!</strong>
                      <p className="alert-banner-desc">{submissionStatus.message}</p>
                      {submissionStatus.mailtoUrl && (
                        <a
                          href={submissionStatus.mailtoUrl}
                          className="reopen-mail-btn"
                        >
                          Click here if your email client didn't open automatically &rarr;
                        </a>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Error Notification Alert */}
              <AnimatePresence>
                {submissionStatus.status === 'error' && (
                  <motion.div
                    className="form-alert-banner error"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <FaExclamationCircle className="alert-banner-icon error-icon" />
                    <div className="alert-banner-content">
                      <strong className="alert-banner-title">Validation Warning</strong>
                      <p className="alert-banner-desc">{submissionStatus.message}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Contact Form */}
              <form onSubmit={handleSubmit} className="premium-contact-form" noValidate>
                {/* Row 1: Full Name & Email Input */}
                <div className="form-grid-row-2">
                  {/* Full Name */}
                  <div className={`form-field-group ${fieldErrors.name ? 'has-error' : ''}`}>
                    <label htmlFor="contact-name" className="field-label">
                      Full Name <span className="required-star">*</span>
                    </label>
                    <div className="field-input-wrapper">
                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Alex Mercer"
                        className="field-input"
                        autoComplete="name"
                        required
                      />
                    </div>
                    {fieldErrors.name && (
                      <span className="field-error-text">
                        <FaExclamationCircle /> {fieldErrors.name}
                      </span>
                    )}
                  </div>

                  {/* Email Input */}
                  <div className={`form-field-group ${fieldErrors.email ? 'has-error' : ''}`}>
                    <label htmlFor="contact-email" className="field-label">
                      Email Address <span className="required-star">*</span>
                    </label>
                    <div className="field-input-wrapper">
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. alex@company.com"
                        className="field-input"
                        autoComplete="email"
                        required
                      />
                    </div>
                    {fieldErrors.email && (
                      <span className="field-error-text">
                        <FaExclamationCircle /> {fieldErrors.email}
                      </span>
                    )}
                  </div>
                </div>

                {/* Row 2: Subject Input */}
                <div className={`form-field-group ${fieldErrors.subject ? 'has-error' : ''}`}>
                  <label htmlFor="contact-subject" className="field-label">
                    Subject <span className="required-star">*</span>
                  </label>
                  <div className="field-input-wrapper">
                    <input
                      type="text"
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="e.g. Java Full Stack Developer Role / Project Proposal"
                      className="field-input"
                      required
                    />
                  </div>
                  {fieldErrors.subject && (
                    <span className="field-error-text">
                      <FaExclamationCircle /> {fieldErrors.subject}
                    </span>
                  )}
                </div>

                {/* Row 3: Message Textarea */}
                <div className={`form-field-group ${fieldErrors.message ? 'has-error' : ''}`}>
                  <div className="label-with-hint">
                    <label htmlFor="contact-message" className="field-label">
                      Your Message <span className="required-star">*</span>
                    </label>
                    <span className="field-character-hint">
                      {formData.message.length} chars (min 10)
                    </span>
                  </div>
                  <div className="field-input-wrapper">
                    <textarea
                      id="contact-message"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Share details regarding your requirements, team, project scope, or opportunity..."
                      className="field-textarea"
                      required
                    />
                  </div>
                  {fieldErrors.message && (
                    <span className="field-error-text">
                      <FaExclamationCircle /> {fieldErrors.message}
                    </span>
                  )}
                </div>

                {/* Form Footer & Submit Button */}
                <div className="form-action-row">
                  <Button
                    variant="primary"
                    size="lg"
                    icon={<FaPaperPlane />}
                    iconPosition="right"
                    disabled={submissionStatus.status === 'loading'}
                    className="submit-contact-btn"
                  >
                    {submissionStatus.status === 'loading' ? 'Preparing Mail...' : 'Send Message'}
                  </Button>

                  <div className="form-security-note">
                    <span className="security-dot" />
                    <span>Frontend verified &bull; Direct transmission</span>
                  </div>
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
