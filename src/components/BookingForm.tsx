import React, { useState, useEffect } from 'react';
import {
  WhatsappLogo,
  EnvelopeSimple,
  CheckCircle,
  MapPin,
  PaperPlaneTilt,
} from '@phosphor-icons/react';
import { useLanguage } from '../i18n/LanguageContext';
import { useCms } from '../cms/CmsContext';
import { cleanWhatsApp } from '../cms/types';

interface BookingFormProps {
  initialService?: string;
  compact?: boolean;
  onSuccessClose?: () => void;
}

interface FormState {
  name: string;
  contact: string;
  service: string;
  city: string;
  message: string;
}

interface FormErrors {
  name?: string;
  contact?: string;
  message?: string;
}

export const BookingForm: React.FC<BookingFormProps> = ({
  initialService = 'iris',
  compact = false,
}) => {
  const { t } = useLanguage();
  const { cms } = useCms();
  const [form, setForm] = useState<FormState>({
    name: '',
    contact: '',
    service: initialService,
    city: t.booking.cities[0].value,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setForm((prev) => ({ ...prev, service: initialService }));
  }, [initialService]);

  const validateField = (field: keyof FormErrors, value: string): string | undefined => {
    const trimmed = value.trim();
    if (field === 'name') {
      if (!trimmed) return t.booking.errors.nameRequired;
    }
    if (field === 'contact') {
      if (!trimmed) return t.booking.errors.contactRequired;
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
      const isPhone = /^[+\d][\d\s\-()]{6,}$/.test(trimmed);
      if (!isEmail && !isPhone) return t.booking.errors.contactInvalid;
    }
    if (field === 'message') {
      if (trimmed.length > 0 && trimmed.length < 5) return t.booking.errors.messageShort;
    }
    return undefined;
  };

  const handleBlur = (field: keyof FormErrors) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, form[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (touched[field] && (field === 'name' || field === 'contact' || field === 'message')) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
    }
  };

  const getServiceLabel = () =>
    t.booking.services.find((s) => s.value === form.service)?.label ?? form.service;

  const buildFormattedText = () => {
    const lines = [
      t.booking.whatsappPrefix,
      `• ${t.booking.nameLabel}: ${form.name.trim()}`,
      `• ${t.booking.contactLabel}: ${form.contact.trim()}`,
      `• ${t.booking.serviceLabel}: ${getServiceLabel()}`,
      `• ${t.booking.cityLabel}: ${form.city}`,
    ];
    if (form.message.trim()) lines.push(`• ${t.booking.messageLabel}: ${form.message.trim()}`);
    return lines.join('\n');
  };

  const whatsappUrl = `https://wa.me/${cleanWhatsApp(cms.contact.phoneGE)}?text=${encodeURIComponent(
    buildFormattedText()
  )}`;
  const mailtoUrl = `mailto:${cms.contact.email}?subject=${encodeURIComponent(
    `StudioPat Booking — ${getServiceLabel()}`
  )}&body=${encodeURIComponent(buildFormattedText())}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {
      name: validateField('name', form.name),
      contact: validateField('contact', form.contact),
      message: validateField('message', form.message),
    };
    setErrors(nextErrors);
    setTouched({ name: true, contact: true, message: true });

    if (nextErrors.name || nextErrors.contact || nextErrors.message) {
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="border border-white/20 bg-zinc-950 p-6 sm:p-8 text-white">
        <div className="flex items-start gap-3">
          <CheckCircle size={28} weight="fill" className="text-[#25D366] shrink-0 mt-0.5" />
          <div>
            <h3 className="text-xl font-normal uppercase tracking-wide">{t.booking.successTitle}</h3>
            <p className="mt-2 text-sm text-white/80 leading-relaxed">{t.booking.successBody}</p>
          </div>
        </div>

        <div className="mt-5 border border-white/15 bg-black/70 p-4 text-xs sm:text-sm text-white/85 whitespace-pre-line font-normal leading-relaxed">
          {buildFormattedText()}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#25D366] px-5 py-3 text-sm font-semibold uppercase tracking-wider text-black transition-transform active:scale-[0.98] hover:brightness-105"
          >
            <WhatsappLogo size={20} weight="fill" />
            <span>{t.booking.whatsappDirectBtn}</span>
          </a>
          <a
            href={mailtoUrl}
            className="inline-flex items-center justify-center gap-2 border border-white bg-white px-5 py-3 text-sm font-semibold uppercase tracking-wider text-black transition-transform active:scale-[0.98] hover:bg-zinc-200"
          >
            <EnvelopeSimple size={18} weight="regular" />
            <span>{t.booking.emailDirectBtn}</span>
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="cursor-pointer inline-flex items-center justify-center border border-white/30 px-4 py-3 text-sm uppercase tracking-wider text-white/85 hover:border-white hover:text-white transition-colors"
          >
            {t.booking.newBookingBtn}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className={compact ? 'grid grid-cols-1 sm:grid-cols-2 gap-4' : 'grid grid-cols-1 md:grid-cols-2 gap-5'}>
        {/* Name */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="booking-name" className="text-xs uppercase tracking-wider text-white/85">
            {t.booking.nameLabel} *
          </label>
          <input
            id="booking-name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            onBlur={() => handleBlur('name')}
            placeholder={t.booking.namePlaceholder}
            aria-invalid={Boolean(errors.name)}
            className="w-full border border-white/25 bg-zinc-950 px-3.5 py-3 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none transition-colors"
          />
          {errors.name && (
            <p role="alert" className="text-xs text-red-400">
              {errors.name}
            </p>
          )}
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="booking-contact" className="text-xs uppercase tracking-wider text-white/85">
            {t.booking.contactLabel} *
          </label>
          <input
            id="booking-contact"
            type="text"
            required
            autoComplete="tel"
            value={form.contact}
            onChange={(e) => handleChange('contact', e.target.value)}
            onBlur={() => handleBlur('contact')}
            placeholder={t.booking.contactPlaceholder}
            aria-invalid={Boolean(errors.contact)}
            className="w-full border border-white/25 bg-zinc-950 px-3.5 py-3 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none transition-colors"
          />
          {errors.contact && (
            <p role="alert" className="text-xs text-red-400">
              {errors.contact}
            </p>
          )}
        </div>

        {/* Service */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="booking-service" className="text-xs uppercase tracking-wider text-white/85">
            {t.booking.serviceLabel}
          </label>
          <select
            id="booking-service"
            value={form.service}
            onChange={(e) => handleChange('service', e.target.value)}
            className="w-full border border-white/25 bg-zinc-950 px-3.5 py-3 text-sm text-white focus:border-white focus:outline-none transition-colors"
          >
            {t.booking.services.map((srv) => (
              <option key={srv.value} value={srv.value} className="bg-zinc-950 text-white">
                {srv.label}
              </option>
            ))}
          </select>
        </div>

        {/* City */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="booking-city"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-white/85"
          >
            <MapPin size={14} weight="regular" />
            <span>{t.booking.cityLabel}</span>
          </label>
          <select
            id="booking-city"
            value={form.city}
            onChange={(e) => handleChange('city', e.target.value)}
            className="w-full border border-white/25 bg-zinc-950 px-3.5 py-3 text-sm text-white focus:border-white focus:outline-none transition-colors"
          >
            {t.booking.cities.map((c) => (
              <option key={c.value} value={c.value} className="bg-zinc-950 text-white">
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="booking-message" className="text-xs uppercase tracking-wider text-white/85">
          {t.booking.messageLabel}
        </label>
        <textarea
          id="booking-message"
          rows={compact ? 3 : 4}
          value={form.message}
          onChange={(e) => handleChange('message', e.target.value)}
          onBlur={() => handleBlur('message')}
          placeholder={t.booking.messagePlaceholder}
          aria-invalid={Boolean(errors.message)}
          className="w-full border border-white/25 bg-zinc-950 px-3.5 py-3 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none transition-colors resize-y"
        />
        {errors.message && (
          <p role="alert" className="text-xs text-red-400">
            {errors.message}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          className="cursor-pointer inline-flex items-center justify-center gap-2 bg-white px-6 py-3 text-sm font-semibold uppercase tracking-wider text-black transition-all hover:bg-zinc-200 active:scale-[0.98] whitespace-nowrap"
        >
          <PaperPlaneTilt size={18} weight="regular" />
          <span>{t.booking.submitBtn}</span>
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 border border-[#25D366] bg-[#25D366]/10 px-5 py-3 text-sm font-semibold uppercase tracking-wider text-[#25D366] transition-all hover:bg-[#25D366] hover:text-black active:scale-[0.98] whitespace-nowrap"
        >
          <WhatsappLogo size={20} weight="fill" />
          <span>{t.booking.whatsappDirectBtn}</span>
        </a>
      </div>
    </form>
  );
};
