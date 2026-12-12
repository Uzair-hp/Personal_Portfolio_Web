import { useState } from 'react';
import DialogueBox from './DialogueBox';
import SectionHeading from './SectionHeading';
import { playBlip, playError, playSave, playSelect } from '../utils/sound';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * "Save Game"-style Contact Form + Direct Links + Resume Download.
 * Validates trimmed fields, handles network timeouts, and falls back to mailto:
 * when VITE_FORMSPREE_ID is not configured.
 */
export default function Contact({ profile }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | saved | error
  const [errorMessage, setErrorMessage] = useState('');
  const formspreeId = import.meta.env.VITE_FORMSPREE_ID;

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (status !== 'idle') {
      setStatus('idle');
      setErrorMessage('');
    }
  };

  const validate = () => {
    const errors = {};
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (name.length < 2) {
      errors.name = 'Please enter at least 2 characters.';
    }
    if (!EMAIL_REGEX.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (message.length < 10) {
      errors.message = 'Please enter a message (at least 10 characters).';
    }
    return { errors, cleaned: { name, email, message } };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { errors, cleaned } = validate();
    if (Object.keys(errors).length > 0) {
      playError();
      setFieldErrors(errors);
      setStatus('error');
      setErrorMessage('Please fix the highlighted fields above.');
      return;
    }

    playSelect();
    setStatus('sending');
    setErrorMessage('');

    if (formspreeId) {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 10000);

      try {
        const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(cleaned),
          signal: controller.signal,
        });
        window.clearTimeout(timeoutId);

        if (!res.ok) {
          const data = await res.json().catch(() => null);
          const msg =
            data?.errors?.[0]?.message ||
            `Could not send message. Please email ${profile.email} directly.`;
          throw new Error(msg);
        }

        playSave();
        setStatus('saved');
        setFormData({ name: '', email: '', message: '' });
        return;
      } catch (err) {
        window.clearTimeout(timeoutId);
        playError();
        setStatus('error');
        setErrorMessage(
          err.name === 'AbortError'
            ? `Request timed out. Please email ${profile.email} directly.`
            : err.message || `Could not send. Please email ${profile.email} directly.`
        );
        return;
      }
    }

    // Graceful mailto fallback when no Formspree ID is configured
    playSave();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${cleaned.name}`);
    const safeMessage = cleaned.message.slice(0, 1200);
    const body = encodeURIComponent(
      `Name: ${cleaned.name}\nEmail: ${cleaned.email}\n\n${safeMessage}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus('saved');
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-10 sm:px-6">
      <SectionHeading
        tag="SAVE GAME"
        title="Contact & Resume"
        subtitle="Send a message or connect directly"
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Save Game Form */}
        <DialogueBox title="SAVE PROGRESS / MESSAGE" className="lg:col-span-7">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1 block font-pixel-ui text-sm font-bold text-ink"
              >
                PLAYER NAME
              </label>
              <input
                id="contact-name"
                type="text"
                maxLength={100}
                value={formData.name}
                onChange={(e) => handleFieldChange('name', e.target.value)}
                aria-invalid={Boolean(fieldErrors.name)}
                placeholder="Recruiter / Hiring Manager"
                className="w-full border-2 border-border bg-surface-muted px-3 py-2 font-sans text-sm text-ink placeholder:text-ink-muted"
              />
              {fieldErrors.name && (
                <p role="alert" className="mt-1 font-sans text-xs font-semibold text-firered">
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1 block font-pixel-ui text-sm font-bold text-ink"
              >
                EMAIL ADDRESS
              </label>
              <input
                id="contact-email"
                type="email"
                maxLength={150}
                value={formData.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                aria-invalid={Boolean(fieldErrors.email)}
                placeholder="you@company.com"
                className="w-full border-2 border-border bg-surface-muted px-3 py-2 font-sans text-sm text-ink placeholder:text-ink-muted"
              />
              {fieldErrors.email && (
                <p role="alert" className="mt-1 font-sans text-xs font-semibold text-firered">
                  {fieldErrors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1 block font-pixel-ui text-sm font-bold text-ink"
              >
                QUEST MESSAGE
              </label>
              <textarea
                id="contact-message"
                rows={4}
                maxLength={2000}
                value={formData.message}
                onChange={(e) => handleFieldChange('message', e.target.value)}
                aria-invalid={Boolean(fieldErrors.message)}
                placeholder="Tell me about the role, team, or project..."
                className="w-full border-2 border-border bg-surface-muted px-3 py-2 font-sans text-sm text-ink placeholder:text-ink-muted"
              />
              {fieldErrors.message && (
                <p role="alert" className="mt-1 font-sans text-xs font-semibold text-firered">
                  {fieldErrors.message}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={status === 'sending'}
                onMouseEnter={() => playBlip()}
                className="pixel-btn bg-[#1E8449] px-5 py-2.5 font-pixel text-xs text-white hover:bg-[#196F3D] disabled:opacity-60"
              >
                {status === 'sending' ? 'SAVING...' : '💾 SAVE & SEND'}
              </button>

              {status === 'saved' && (
                <span role="status" className="font-pixel-ui text-sm font-bold text-emerald">
                  ✓ Game saved! {formspreeId ? 'Message sent.' : 'Email draft opened.'}
                </span>
              )}
              {status === 'error' && errorMessage && (
                <span role="alert" className="font-pixel-ui text-sm font-bold text-firered">
                  ! {errorMessage}
                </span>
              )}
            </div>
          </form>
        </DialogueBox>

        {/* Direct Links & Resume */}
        <DialogueBox title="TRAINER LINKS" className="flex flex-col justify-between lg:col-span-5">
          <div className="space-y-3 font-sans text-sm">
            <div>
              <span className="block font-pixel-ui text-xs font-bold text-ink-muted">
                EMAIL
              </span>
              <a
                href={`mailto:${profile.email}`}
                onClick={() => playSelect()}
                className="break-all font-semibold text-ink underline decoration-emerald decoration-2 underline-offset-4 hover:text-emerald"
              >
                {profile.email}
              </a>
            </div>

            {profile.phone && (
              <div>
                <span className="block font-pixel-ui text-xs font-bold text-ink-muted">
                  PHONE
                </span>
                <a
                  href={`tel:${profile.phone}`}
                  className="font-semibold text-ink hover:text-emerald"
                >
                  {profile.phone}
                </a>
              </div>
            )}

            <div>
              <span className="block font-pixel-ui text-xs font-bold text-ink-muted">
                LOCATION
              </span>
              <span className="font-semibold text-ink">{profile.location}</span>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSelect()}
                onMouseEnter={() => playBlip()}
                className="pixel-btn bg-surface-muted px-3 py-2 font-pixel-ui text-xs font-bold text-ink hover:bg-[#FACC15] hover:text-black"
              >
                GITHUB ↗
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSelect()}
                onMouseEnter={() => playBlip()}
                className="pixel-btn bg-surface-muted px-3 py-2 font-pixel-ui text-xs font-bold text-ink hover:bg-[#FACC15] hover:text-black"
              >
                LINKEDIN ↗
              </a>
            </div>
          </div>

          <div className="mt-6 border-t-2 border-border pt-4">
            <a
              href={profile.resumeUrl}
              download={profile.resumeFilename}
              onClick={() => playSelect()}
              onMouseEnter={() => playBlip()}
              className="pixel-btn block w-full bg-[#C0392B] px-4 py-3 text-center font-pixel text-xs text-white hover:bg-[#A93226]"
            >
              ↓ DOWNLOAD RESUME (PDF)
            </a>
          </div>
        </DialogueBox>
      </div>
    </section>
  );
}
