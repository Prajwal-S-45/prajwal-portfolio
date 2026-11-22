/**
 * ============================================================================
 * CONTACT FORM SERVICE & INTEGRATION GUIDE
 * ============================================================================
 * 
 * IMPORTANT HONESTY NOTICE:
 * By default, this portfolio uses client-side validation and generates a pre-formatted
 * direct mailto link to open the sender's email client (e.g., Gmail, Outlook).
 * 
 * HOW TO CONNECT AN ACTUAL BACKEND / EMAIL SERVICE LATER:
 * ----------------------------------------------------------------------------
 * 
 * OPTION 1: EmailJS (Free & No Backend Required)
 * 1. Sign up at https://www.emailjs.com/
 * 2. Create an Email Service (Gmail / Outlook) and note your SERVICE_ID.
 * 3. Create an Email Template with fields: {{name}}, {{email}}, {{subject}}, {{message}}.
 * 4. Install the SDK: npm install @emailjs/browser
 * 5. Set provider: 'emailjs' and fill your credentials below in SERVICE_CONFIG.
 * 
 * OPTION 2: Formspree (Direct HTTP POST)
 * 1. Sign up at https://formspree.io/ and create a new form.
 * 2. Copy your Form ID (e.g., "xpwkrobl").
 * 3. Set provider: 'formspree' and update formspreeEndpoint below.
 * 
 * OPTION 3: Web3Forms (Access Key based)
 * 1. Generate an access key at https://web3forms.com/
 * 2. Set provider: 'web3forms' and provide your access_key.
 * 
 * OPTION 4: Custom Java Spring Boot / Node.js Backend API
 * 1. Create a POST endpoint (e.g. https://api.yourdomain.com/contact).
 * 2. Set provider: 'custom' and update customEndpoint below.
 * ============================================================================
 */

export const SERVICE_CONFIG = {
  // Available providers: 'mailto' | 'emailjs' | 'formspree' | 'web3forms' | 'custom'
  currentProvider: 'mailto',

  // Config for EmailJS
  emailjs: {
    serviceId: 'YOUR_SERVICE_ID',
    templateId: 'YOUR_TEMPLATE_ID',
    publicKey: 'YOUR_PUBLIC_KEY'
  },

  // Config for Formspree
  formspree: {
    formId: 'YOUR_FORMSPREE_ID' // e.g. "xpwkrobl"
  },

  // Config for Web3Forms
  web3forms: {
    accessKey: 'YOUR_WEB3FORMS_ACCESS_KEY'
  },

  // Config for Custom API
  custom: {
    endpoint: '/api/contact'
  }
};

/**
 * Validates the contact form fields.
 * Returns an object with { isValid: boolean, errors: Record<string, string> }
 */
export const validateContactForm = ({ name, email, subject, message }) => {
  const errors = {};

  // Name validation
  if (!name || !name.trim()) {
    errors.name = 'Please enter your full name.';
  } else if (name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailRegex.test(email.trim())) {
    errors.email = 'Please enter a valid email address (e.g. name@domain.com).';
  }

  // Subject validation
  if (!subject || !subject.trim()) {
    errors.subject = 'Please specify a subject.';
  } else if (subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  // Message validation
  if (!message || !message.trim()) {
    errors.message = 'Please write your message.';
  } else if (message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters long.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Sends or prepares the message depending on the configured provider.
 */
export const sendContactMessage = async (formData, recipientEmail = 'contact.prajwalsa@gmail.com') => {
  const { currentProvider } = SERVICE_CONFIG;

  switch (currentProvider) {
    case 'emailjs': {
      // Example integration:
      // import emailjs from '@emailjs/browser';
      // return await emailjs.send(
      //   SERVICE_CONFIG.emailjs.serviceId,
      //   SERVICE_CONFIG.emailjs.templateId,
      //   formData,
      //   SERVICE_CONFIG.emailjs.publicKey
      // );
      throw new Error('EmailJS service is not configured yet with valid credentials.');
    }

    case 'formspree': {
      const response = await fetch(`https://formspree.io/f/${SERVICE_CONFIG.formspree.formId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (!response.ok) throw new Error('Formspree submission failed.');
      return { success: true, mode: 'formspree' };
    }

    case 'web3forms': {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          access_key: SERVICE_CONFIG.web3forms.accessKey,
          ...formData
        })
      });
      const data = await response.json();
      if (!data.success) throw new Error(data.message || 'Web3Forms submission failed.');
      return { success: true, mode: 'web3forms' };
    }

    case 'custom': {
      const response = await fetch(SERVICE_CONFIG.custom.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (!response.ok) throw new Error('Custom API endpoint submission failed.');
      return { success: true, mode: 'custom' };
    }

    case 'mailto':
    default: {
      // Honest default: Client-side preparation that opens native or web email client
      const encodedSubject = encodeURIComponent(formData.subject);
      const encodedBody = encodeURIComponent(
        `Hi Prajwal,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}\n\n---\nSent from Prajwal's Developer Portfolio.`
      );
      const mailtoUrl = `mailto:${recipientEmail}?subject=${encodedSubject}&body=${encodedBody}`;

      return {
        success: true,
        mode: 'mailto',
        mailtoUrl,
        notice: 'Email client opened with pre-filled details. No unconfigured backend was simulated.'
      };
    }
  }
};
