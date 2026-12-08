import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  Copy,
  Check,
  Send,
  ArrowUpRight,
  AlertCircle,
  Info,
} from 'lucide-react';
import { PROFILE_DATA } from '../data/profile.js';
import SectionHeading from './SectionHeading.jsx';
import {
  dispatchContactMessage,
  isBackendContactConfigured,
} from '../services/contactService.js';
import { sectionReveal, viewportSettings } from '../utils/motionPresets.js';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const backendReady = isBackendContactConfigured();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status) {
      setStatus(null);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      const result = await dispatchContactMessage(formData);

      if (result.mode === 'validation_error') {
        setErrors(result.errors);
        return;
      }

      if (result.mode === 'backend_sent') {
        setStatus({
          type: 'success',
          message: 'Votre message a bien été transmis au service de messagerie.',
        });
        setFormData(INITIAL_FORM);
        return;
      }

      if (result.mode === 'mailto_ready') {
        setStatus({
          type: 'mailto',
          mailtoUrl: result.mailtoUrl,
          message:
            'Aucun service backend n’est actuellement connecté pour envoyer ce formulaire automatiquement. Utilisez le bouton ci-dessous pour ouvrir votre messagerie avec votre message pré-rempli.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message:
          'Impossible de joindre le service backend pour le moment. Vous pouvez écrire directement par e-mail.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 border-b border-white/[0.06]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Collaboration & Opportunités"
          title="Me contacter"
          description="Recruteurs, équipes techniques et développeurs : je suis ouvert aux échanges autour d’un stage académique en développement backend Java / Spring Boot ou de collaborations sur des projets logiciels."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Direct Contact Channels */}
          <motion.div
            variants={sectionReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            className="lg:col-span-5 rounded-2xl bg-[#161B22] border border-white/10 p-6 sm:p-8 space-y-6"
          >
            <div>
              <h3 className="text-lg font-bold text-[#F8FAFC]">
                Coordonnées directes
              </h3>
              <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">
                Disponible à Dakar et à distance pour échanger sur vos projets backend et opportunités de stage.
              </p>
            </div>

            <div className="divide-y divide-white/[0.06]">
              {/* Email */}
              <div className="py-4 first:pt-0 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#0D1117] border border-white/10 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#94A3B8]">E-mail</p>
                    <a
                      href={`mailto:${PROFILE_DATA.contact.email}`}
                      className="text-sm font-medium text-[#F8FAFC] hover:text-[#2563EB] transition-colors truncate block"
                    >
                      {PROFILE_DATA.contact.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copier l'adresse e-mail"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg bg-[#0D1117] border border-white/10 hover:border-[#2563EB]/50 text-xs font-medium text-[#CBD5E1] hover:text-[#F8FAFC] transition-colors shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
                      <span>Copié</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copier</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="py-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#0D1117] border border-white/10 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-[#94A3B8]">Téléphone</p>
                  <a
                    href={PROFILE_DATA.contact.phoneHref}
                    className="text-sm font-medium font-mono tabular-nums text-[#F8FAFC] hover:text-[#2563EB] transition-colors"
                  >
                    {PROFILE_DATA.contact.phone}
                  </a>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="py-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#0D1117] border border-white/10 flex items-center justify-center shrink-0">
                    <Linkedin className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#94A3B8]">LinkedIn</p>
                    <a
                      href={PROFILE_DATA.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-[#F8FAFC] hover:text-[#2563EB] transition-colors truncate block"
                    >
                      abdoulaye-thior88b5b1336
                    </a>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#94A3B8] shrink-0" aria-hidden="true" />
              </div>

              {/* GitHub */}
              <div className="py-4 last:pb-0 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#0D1117] border border-white/10 flex items-center justify-center shrink-0">
                    <Github className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#94A3B8]">GitHub</p>
                    <a
                      href={PROFILE_DATA.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-[#F8FAFC] hover:text-[#2563EB] transition-colors truncate block"
                    >
                      github.com/Thiordev221
                    </a>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#94A3B8] shrink-0" aria-hidden="true" />
              </div>
            </div>
          </motion.div>

          {/* Contact Form (prepared for future backend API integration) */}
          <motion.form
            variants={sectionReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 rounded-2xl bg-[#161B22] border border-white/10 p-6 sm:p-8 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/[0.08]">
              <h3 className="text-lg font-bold text-[#F8FAFC]">
                Envoyer un message
              </h3>
              <span className="text-xs text-[#94A3B8]">
                {backendReady
                  ? 'Service de messagerie connecté'
                  : 'Préparation directe vers messagerie e-mail'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-[#E2E8F0] mb-2"
                >
                  Nom
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Votre nom complet"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full px-4 py-2.5 min-h-[44px] rounded-lg bg-[#0D1117] border border-white/10 focus:border-[#2563EB] text-sm text-[#F8FAFC] placeholder:text-[#64748B] transition-colors focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-[#E2E8F0] mb-2"
                >
                  Adresse e-mail
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="vous@exemple.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full px-4 py-2.5 min-h-[44px] rounded-lg bg-[#0D1117] border border-white/10 focus:border-[#2563EB] text-sm text-[#F8FAFC] placeholder:text-[#64748B] transition-colors focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-sm font-medium text-[#E2E8F0] mb-2"
              >
                Sujet
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Ex. Proposition de stage académique Backend Java"
                aria-invalid={Boolean(errors.subject)}
                className="w-full px-4 py-2.5 min-h-[44px] rounded-lg bg-[#0D1117] border border-white/10 focus:border-[#2563EB] text-sm text-[#F8FAFC] placeholder:text-[#64748B] transition-colors focus:outline-none"
              />
              {errors.subject && (
                <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-[#E2E8F0] mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Décrivez votre besoin, votre projet ou votre opportunité..."
                aria-invalid={Boolean(errors.message)}
                className="w-full px-4 py-3 rounded-lg bg-[#0D1117] border border-white/10 focus:border-[#2563EB] text-sm text-[#F8FAFC] placeholder:text-[#64748B] transition-colors focus:outline-none resize-y"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
              )}
            </div>

            {/* Honest Feedback Banner */}
            {status && (
              <div
                role="status"
                className={`rounded-xl p-4 border text-sm space-y-3 ${
                  status.type === 'success'
                    ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-200'
                    : status.type === 'error'
                      ? 'bg-rose-950/30 border-rose-500/30 text-rose-200'
                      : 'bg-[#0D1117] border-[#2563EB]/35 text-[#CBD5E1]'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {status.type === 'error' ? (
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <p className="leading-relaxed">{status.message}</p>
                </div>

                {status.type === 'mailto' && status.mailtoUrl && (
                  <a
                    href={status.mailtoUrl}
                    className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-xs sm:text-sm font-semibold text-[#F8FAFC] transition-colors"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Ouvrir dans mon client mail</span>
                  </a>
                )}
              </div>
            )}

            <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-[#94A3B8]">
                Ou écrivez directement à{' '}
                <a
                  href={`mailto:${PROFILE_DATA.contact.email}`}
                  className="text-[#F8FAFC] underline decoration-[#2563EB]/60 underline-offset-4 hover:text-[#2563EB] transition-colors"
                >
                  {PROFILE_DATA.contact.email}
                </a>
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-sm font-semibold text-[#F8FAFC] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {submitting
                    ? 'Traitement...'
                    : backendReady
                      ? 'Envoyer le message'
                      : 'Préparer le message'}
                </span>
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
