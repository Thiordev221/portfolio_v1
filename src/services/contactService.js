import { PROFILE_DATA } from '../data/profile.js';

/**
 * Contact service abstraction ready for future Spring Boot / REST backend integration.
 * Configure VITE_CONTACT_API_URL in .env when a backend endpoint is deployed.
 */
const CONTACT_API_URL = import.meta.env?.VITE_CONTACT_API_URL || '';

export function isBackendContactConfigured() {
  return Boolean(CONTACT_API_URL.trim());
}

export function validateContactPayload(payload) {
  const errors = {};
  const name = (payload.name || '').trim();
  const email = (payload.email || '').trim();
  const subject = (payload.subject || '').trim();
  const message = (payload.message || '').trim();

  if (name.length < 2) {
    errors.name = 'Veuillez saisir votre nom complet (minimum 2 caractères).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Veuillez saisir une adresse e-mail valide.';
  }
  if (subject.length < 3) {
    errors.subject = 'Veuillez préciser un sujet (minimum 3 caractères).';
  }
  if (message.length < 10) {
    errors.message = 'Votre message doit contenir au moins 10 caractères.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized: { name, email, subject, message },
  };
}

export function buildMailtoHref({ name, email, subject, message }) {
  const bodyLines = [
    `Nom : ${name}`,
    `E-mail : ${email}`,
    '',
    message,
  ].join('\n');

  const params = new URLSearchParams({
    subject: `[Portfolio] ${subject}`,
    body: bodyLines,
  });

  return `mailto:${PROFILE_DATA.contact.email}?${params.toString()}`;
}

export async function dispatchContactMessage(payload) {
  const validation = validateContactPayload(payload);
  if (!validation.isValid) {
    return {
      mode: 'validation_error',
      errors: validation.errors,
    };
  }

  if (isBackendContactConfigured()) {
    const response = await fetch(CONTACT_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(validation.sanitized),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return {
      mode: 'backend_sent',
      data: validation.sanitized,
    };
  }

  // No backend connected yet: return honest mailto handoff instead of simulating a fake server response
  return {
    mode: 'mailto_ready',
    mailtoUrl: buildMailtoHref(validation.sanitized),
    data: validation.sanitized,
  };
}
