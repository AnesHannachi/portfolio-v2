'use client';

import { useEffect, useRef, useState } from 'react';
import { LoaderCircle, Mail, Send, Smartphone, X } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import { EMAIL, GITHUB_URL, PHONE_HREF, WEB3FORMS_KEY } from '@/data/contact';

const stamps = { sent: 'Envoyé', manual: 'Prêt à partir' };

const purposes = [
  { label: 'Un stage', subject: 'Proposition de stage', hint: 'Bonjour Anes, nous cherchons un stagiaire pour…' },
  { label: 'Un projet freelance', subject: 'Projet freelance', hint: "Bonjour Anes, j'ai un projet de site pour…" },
  { label: 'Une collaboration', subject: 'Proposition de collaboration', hint: "Bonjour Anes, j'aimerais travailler avec vous sur…" },
  { label: 'Autre chose', subject: 'Prise de contact', hint: 'Bonjour Anes, …' },
];

// Au-delà, certaines messageries ignorent ou coupent le lien : le message est alors à coller
const MAX_LINK_LENGTH = 2000;

const SEND_TIMEOUT = 15000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Web3Forms transmet le message par e-mail ; le champ « email » devient l'adresse de réponse
async function sendMessage(fields) {
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: WEB3FORMS_KEY, from_name: 'Portfolio', ...fields }),
    signal: AbortSignal.timeout(SEND_TIMEOUT),
  });
  const result = await response.json();
  if (!response.ok || !result.success) throw new Error('Message refusé par Web3Forms');
}

const fieldClass =
  'block w-full px-3.5 py-3 rounded-[0.625rem] border-2 bg-field text-ink text-base leading-normal placeholder:text-hint resize-none outline-none! focus:border-accent transition-colors duration-200';

const secondaryClass =
  'flex items-center justify-center min-h-[3.25rem] px-2 rounded-lg border-2 border-outline text-[0.9375rem] max-[359px]:text-[0.8125rem] font-bold whitespace-nowrap cursor-pointer transition-colors duration-200 hover:border-accent';

function PreviewLine({ label, value, placeholder }) {
  return (
    <p className="flex gap-3 py-[0.5625rem] border-b border-[#e2e6f2]">
      <span className="shrink-0 w-11 text-[#5b6275]">{label}</span>
      <span className={`min-w-0 truncate ${value ? 'font-bold' : 'text-[#6b7285]'}`}>{value || placeholder}</span>
    </p>
  );
}

// L'e-mail se compose en direct ; sur un long message, on garde la fin visible
function EmailPreview({ name, subject, message, hint, stamp }) {
  return (
    <div
      aria-hidden="true"
      className="hidden md:flex relative flex-1 flex-col min-h-[15.625rem] px-5 pt-2 pb-[1.125rem] rounded-xl bg-white text-[#05050f] text-[0.9375rem]"
    >
      <PreviewLine label="À" value="Anes Hannachi" />
      <PreviewLine label="De" value={name} placeholder="Votre nom" />
      <PreviewLine label="Objet" value={subject} />
      <div className="flex flex-col-reverse flex-[1_1_0] min-h-[6.875rem] mt-3 overflow-hidden">
        <p className={`shrink-0 mb-auto leading-[1.55] whitespace-pre-wrap wrap-anywhere ${message ? '' : 'text-[#6b7285]'}`}>
          {message || hint}
        </p>
      </div>
      <span
        className={`absolute right-4 bottom-4 px-3.5 py-1.5 rounded-lg border-3 border-btn bg-white text-btn font-bold -rotate-7 transition-[scale] duration-300 ${
          stamp ? 'scale-100' : 'scale-0'
        }`}
      >
        {stamp}
      </span>
    </div>
  );
}

function CopyButton({ text, label, copiedLabel, failedLabel, icon, className }) {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (!status) return undefined;
    const timer = setTimeout(() => setStatus(null), 3000);
    return () => clearTimeout(timer);
  }, [status]);

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <button type="button" onClick={handleClick} className={className}>
      {icon}
      <span aria-live="polite">
        {status === 'copied' ? copiedLabel : status === 'failed' ? failedLabel : label}
      </span>
    </button>
  );
}

function ContactForm({ form, setForm, status, onSubmit, onManual }) {
  const [errors, setErrors] = useState({});
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const isSending = status === 'sending';

  const handleChange = ({ target }) => {
    if (isSending) return;
    setForm((prev) => ({ ...prev, [target.name]: target.value }));
    if (target.value.trim()) setErrors((prev) => ({ ...prev, [target.name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSending) return;
    const nextErrors = {
      name: form.name.trim() ? undefined : 'Indiquez votre nom.',
      email: EMAIL_PATTERN.test(form.email.trim()) ? undefined : 'Indiquez un e-mail valide.',
      message: form.message.trim() ? undefined : 'Écrivez quelques mots.',
    };
    setErrors(nextErrors);
    if (nextErrors.name) nameRef.current.focus();
    else if (nextErrors.email) emailRef.current.focus();
    else if (nextErrors.message) messageRef.current.focus();
    else onSubmit(new FormData(e.currentTarget).has('botcheck'));
  };

  const errorProps = (field) => ({
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': `contact-${field}-error`,
    className: `${fieldClass} ${errors[field] ? 'border-red-400' : 'border-field-line'}`,
  });
  const labelClass = 'block mb-2 font-bold text-ink';
  const errorClass = 'min-h-[1.3125rem] mt-1 text-sm text-error';

  return (
    <form onSubmit={handleSubmit} noValidate>
      <fieldset className="mb-5">
        <legend className={labelClass}>C&apos;est pour quoi ?</legend>
        <div className="flex flex-wrap gap-2">
          {purposes.map(({ label }, i) => (
            <label key={label} className="relative cursor-pointer">
              <input
                type="radio"
                name="purpose"
                checked={form.purpose === i}
                onChange={() => { if (!isSending) setForm((prev) => ({ ...prev, purpose: i })); }}
                className="peer absolute inset-0 opacity-0 cursor-pointer"
              />
              <span className="block px-4 py-[0.5625rem] rounded-[0.5625rem] bg-chip text-body text-[0.9375rem] font-semibold transition-colors duration-200 peer-[:hover:not(:checked)]:bg-chip-hover peer-checked:bg-btn peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-[#93C5FD]">
                {label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid lg:grid-cols-2 gap-x-3.5">
        <div className="mb-3.5">
          <label htmlFor="contact-name" className={labelClass}>Votre nom</label>
          <input
            ref={nameRef}
            id="contact-name"
            name="name"
            autoComplete="name"
            maxLength={80}
            placeholder="Prénom et nom"
            value={form.name}
            onChange={handleChange}
            {...errorProps('name')}
          />
          <p id="contact-name-error" className={errorClass}>{errors.name}</p>
        </div>
        <div className="mb-3.5">
          <label htmlFor="contact-email" className={labelClass}>Votre e-mail</label>
          <input
            ref={emailRef}
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={120}
            placeholder="nom@exemple.com"
            value={form.email}
            onChange={handleChange}
            {...errorProps('email')}
          />
          <p id="contact-email-error" className={errorClass}>{errors.email}</p>
        </div>
      </div>

      <div className="mb-3.5">
        <label htmlFor="contact-message" className={labelClass}>Votre message</label>
        <textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          rows={5}
          maxLength={1500}
          placeholder={purposes[form.purpose].hint}
          value={form.message}
          onChange={handleChange}
          {...errorProps('message')}
        />
        <p id="contact-message-error" className={errorClass}>{errors.message}</p>
      </div>

      {/* Piège à robots : invisible, un visiteur ne le coche jamais */}
      <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" className="hidden" />

      <div role="alert">
        {status === 'error' && (
          <p className="mb-3.5 px-4 py-3 rounded-[0.625rem] border-2 border-error text-error font-semibold">
            Le message n&apos;est pas parti. Réessayez, ou envoyez-le depuis votre messagerie.
          </p>
        )}
      </div>

      <button
        type="submit"
        aria-disabled={isSending}
        className="group btn-primary w-full !flex items-center justify-center gap-2.5 min-h-[3.25rem] !text-[1.05rem] aria-disabled:opacity-80 aria-disabled:cursor-progress"
      >
        <span aria-live="polite">
          {isSending ? 'Envoi en cours…' : status === 'error' ? 'Réessayer' : 'Envoyer le message'}
        </span>
        {isSending ? (
          <LoaderCircle aria-hidden="true" className="w-5 h-5 animate-spin" />
        ) : (
          <Send aria-hidden="true" className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]" />
        )}
      </button>
      {status === 'error' ? (
        <button type="button" onClick={onManual} className={`${secondaryClass} w-full mt-3`}>
          Envoyer depuis ma messagerie
        </button>
      ) : (
        <p className="mt-3 text-center text-sm text-muted">Votre e-mail sert seulement à vous répondre.</p>
      )}
    </form>
  );
}

function SentScreen({ name, email, onClose, onRestart }) {
  const ref = useRef(null);
  useEffect(() => ref.current.focus(), []);

  return (
    <div ref={ref} tabIndex={-1} className="outline-none!">
      <Send aria-hidden="true" className="animate-plane w-[3.25rem] h-[3.25rem] text-accent" />
      <h3 className="mt-[1.125rem] mb-2.5 text-[1.7rem] leading-[1.15]">Message envoyé</h3>
      <p className="text-soft leading-[1.65] wrap-anywhere">
        Merci <strong className="text-ink">{name}</strong>{'\u00a0'}! Je vous réponds à{' '}
        <strong className="text-ink">{email}</strong>.
      </p>
      <div className="grid sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-3 mt-6">
        <button type="button" onClick={onClose} className="btn-primary !flex items-center justify-center min-h-[3.25rem]">
          Continuer la visite
        </button>
        <button type="button" onClick={onRestart} className={secondaryClass}>
          Écrire un autre message
        </button>
      </div>
    </div>
  );
}

// Secours si l'envoi échoue : le visiteur envoie lui-même le message
function ReadyScreen({ fullText, gmailUrl, mailtoUrl, isLong, onEdit }) {
  const ref = useRef(null);
  useEffect(() => ref.current.focus(), []);

  return (
    <div ref={ref} tabIndex={-1} className="outline-none!">
      <Send aria-hidden="true" className="animate-plane w-[3.25rem] h-[3.25rem] text-accent" />
      <h3 className="mt-[1.125rem] mb-2.5 text-[1.7rem] leading-[1.15]">Votre e-mail est prêt</h3>
      <p className="text-soft leading-[1.65]">
        {isLong
          ? "Votre message est long : copiez-le d'abord, puis collez-le dans l'e-mail."
          : "Ouvrez-le dans Gmail ou dans votre messagerie, puis cliquez sur «\u00a0Envoyer\u00a0»."}
      </p>
      <div className="grid grid-cols-2 gap-3 mt-6">
        <a
          href={gmailUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary col-span-2 !flex items-center justify-center gap-2.5 min-h-[3.25rem] !text-[1.05rem]"
        >
          <SiGmail aria-hidden="true" className="w-5 h-5" />
          Ouvrir dans Gmail
        </a>
        <a href={mailtoUrl} className={secondaryClass}>Autre messagerie</a>
        <CopyButton
          text={fullText}
          label="Copier le message"
          copiedLabel="Message copié"
          failedLabel="Copie impossible"
          className={secondaryClass}
        />
      </div>
      <p className="mt-5 text-sm leading-relaxed text-muted">
        Rien ne s&apos;ouvre ? Copiez le message et envoyez-le à{' '}
        <strong className="text-ink wrap-anywhere">{EMAIL}</strong>.
      </p>
      <button
        type="button"
        onClick={onEdit}
        className="mt-2 min-h-11 font-bold text-accent cursor-pointer hover:underline underline-offset-4"
      >
        Modifier le message
      </button>
    </div>
  );
}

/**
 * Envoie le message par Web3Forms et le confirme dans la fenêtre. En cas d'échec, le visiteur peut
 * l'envoyer depuis Gmail ou sa messagerie.
 * Le brouillon est gardé si la fenêtre est fermée puis rouverte.
 */
export default function ContactModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);
  const pressedBackdrop = useRef(false);
  const [form, setForm] = useState({ purpose: 0, name: '', email: '', message: '' });
  // form → sending → sent, ou error → manual (envoi par la messagerie du visiteur)
  const [status, setStatus] = useState('form');

  const name = form.name.trim();
  const email = form.email.trim();
  const message = form.message.trim();
  const { subject: purposeSubject, hint } = purposes[form.purpose];
  const subject = name ? `${purposeSubject} de ${name}` : purposeSubject;
  const body = `${message}\n\n${name}`;
  const linkSubject = encodeURIComponent(subject);
  const linkBody = encodeURIComponent(body.replace(/\r?\n/g, '\r\n'));
  const isLong = linkBody.length > MAX_LINK_LENGTH;
  const mailtoUrl = `mailto:${EMAIL}?subject=${linkSubject}${isLong ? '' : `&body=${linkBody}`}`;
  const gmailUrl =
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}` +
    `&su=${linkSubject}${isLong ? '' : `&body=${linkBody}`}`;

  useEffect(() => {
    if (!isOpen) return undefined;

    const dialog = dialogRef.current;
    const { overflow, paddingRight } = document.body.style;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = `${scrollbar}px`;
    dialog.showModal();
    dialog.querySelector('input:checked')?.focus();

    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      dialog.close();
    };
  }, [isOpen]);

  const handleSubmit = async (isBot) => {
    setStatus('sending');
    try {
      if (!isBot) await sendMessage({ name, email, subject, message });
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  const startNewMessage = () => {
    setForm((prev) => ({ ...prev, message: '' }));
    setStatus('form');
  };

  const close = () => dialogRef.current.close();

  // Échap, croix et clic à l'extérieur passent tous par la fermeture native
  const handleClosed = (e) => {
    if (e.currentTarget.open) return;
    if (status === 'sent') startNewMessage();
    else if (status !== 'sending') setStatus('form');
    onClose();
  };

  if (!isOpen) return null;

  const directClass = 'flex items-center gap-2 min-h-11 cursor-pointer hover:underline underline-offset-4';
  const iconClass = 'w-5 h-5 shrink-0';

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="contact-title"
      onClose={handleClosed}
      onPointerDown={(e) => { pressedBackdrop.current = e.target === e.currentTarget; }}
      onClick={(e) => { if (pressedBackdrop.current && e.target === e.currentTarget) close(); }}
      className="open:flex w-full h-full max-w-none max-h-none md:p-5 overflow-y-auto overscroll-contain bg-transparent text-ink backdrop:bg-[#03030a]/88"
    >
      <div className="relative md:m-auto w-full md:max-w-[62.5rem] min-h-full md:min-h-0 grid grid-rows-[auto_1fr_auto] md:grid-rows-none md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:rounded-[1.25rem] overflow-hidden bg-panel transition-[opacity,translate] duration-300 starting:opacity-0 starting:translate-y-6">
        <button
          type="button"
          onClick={close}
          aria-label="Fermer la fenêtre"
          className="absolute z-10 right-2.5 top-4 md:right-3.5 md:top-3.5 w-11 h-11 grid place-items-center rounded-[0.625rem] text-white md:text-muted cursor-pointer transition-colors duration-200 hover:bg-white/8 md:hover:bg-tag md:hover:text-ink"
        >
          <X aria-hidden="true" className="w-5 h-5" />
        </button>

        <div className="contents md:flex flex-col md:px-8 md:pt-9 md:pb-6 md:bg-btn md:text-white">
          <h2 id="contact-title" className="row-start-1 bg-btn text-white pl-5 pr-16 pt-[1.625rem] pb-[1.375rem] md:p-0 text-[1.7rem] md:text-[2rem] leading-[1.1]">
            Travaillons ensemble
          </h2>
          <p className="hidden md:flex items-baseline gap-2.5 mt-3 mb-6 text-[0.9375rem] leading-normal">
            <span className="shrink-0 w-[0.5625rem] h-[0.5625rem] rounded-full bg-green-400 animate-pulse" />
            Disponible pour un stage, du freelance ou une collaboration
          </p>
          <EmailPreview name={name} subject={subject} message={message} hint={hint} stamp={stamps[status]} />
          <ul className="row-start-3 flex flex-wrap justify-between gap-x-2 md:gap-x-3.5 gap-y-1 px-5 pt-2 pb-[1.125rem] md:p-0 md:mt-[1.125rem] text-sm md:text-[0.9375rem] font-semibold">
            <li>
              <CopyButton
                text={EMAIL}
                label="Copier mon e-mail"
                copiedLabel="Adresse copiée"
                failedLabel={EMAIL}
                icon={<Mail aria-hidden="true" className={iconClass} />}
                className={directClass}
              />
            </li>
            <li>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={directClass}>
                <FaGithub aria-hidden="true" className={iconClass} />
                GitHub
              </a>
            </li>
            <li>
              <a href={PHONE_HREF} className={directClass}>
                <Smartphone aria-hidden="true" className={iconClass} />
                Appeler
              </a>
            </li>
          </ul>
        </div>

        <div className="row-start-2 md:row-start-auto grid content-start md:content-center px-5 pt-[1.375rem] pb-2 md:px-8 md:pt-9 md:pb-7">
          {status === 'sent' ? (
            <SentScreen name={name} email={email} onClose={close} onRestart={startNewMessage} />
          ) : status === 'manual' ? (
            <ReadyScreen
              fullText={`Objet : ${subject}\n\n${body}`}
              gmailUrl={gmailUrl}
              mailtoUrl={mailtoUrl}
              isLong={isLong}
              onEdit={() => setStatus('form')}
            />
          ) : (
            <ContactForm
              form={form}
              setForm={setForm}
              status={status}
              onSubmit={handleSubmit}
              onManual={() => setStatus('manual')}
            />
          )}
        </div>
      </div>
    </dialog>
  );
}
