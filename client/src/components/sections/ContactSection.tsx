'use client';

import React, { useEffect, useState } from 'react';
import {
  Phone,
  MessageCircle,
  Send,
  CheckCircle2,
  Instagram,
  Youtube,
} from 'lucide-react';
import { academyConfig } from '@/data/academyConfig';
import { api } from '@/lib/api';
import { buildWhatsAppUrl, sanitizePhoneForLink } from '@/lib/utils';

interface ContactSectionProps {
  prefilledClass?: string;
}

export function ContactSection({ prefilledClass = '' }: ContactSectionProps) {
  const [studentName, setStudentName] = useState('');
  const [age, setAge] = useState('');
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredClass, setPreferredClass] = useState(
    prefilledClass || academyConfig.classes[0].title
  );
  const [preferredBranch, setPreferredBranch] = useState(academyConfig.branches[0].place);
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (prefilledClass) setPreferredClass(prefilledClass);
  }, [prefilledClass]);

  const { contact } = academyConfig;
  const telHref = `tel:${sanitizePhoneForLink(contact.phone)}`;
  const generalWaHref = buildWhatsAppUrl(
    contact.whatsappNumber,
    `Namaskaram! I would like to enquire about classical dance classes at ${academyConfig.academyName}.`
  );

  function buildApplicationWhatsAppHref(): string {
    const summary = [
      `Namaskaram! Admission Application for ${academyConfig.academyName}:`,
      `• Student Name: ${studentName || 'N/A'}`,
      `• Age: ${age || 'N/A'}`,
      `• Parent/Guardian: ${parentName || 'N/A'}`,
      `• Phone: ${phone || 'N/A'}`,
      `• Email: ${email || 'N/A'}`,
      `• Preferred Class: ${preferredClass}`,
      `• Preferred Branch: ${preferredBranch}`,
      message ? `• Message: ${message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return buildWhatsAppUrl(contact.whatsappNumber, summary);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    // Client-side validation
    if (studentName.trim().length < 2) {
      setErrorMsg('Please enter the student’s full name.');
      return;
    }
    const ageNum = Number(age);
    if (!age || Number.isNaN(ageNum) || ageNum < 3 || ageNum > 85) {
      setErrorMsg('Please enter a valid age between 3 and 85.');
      return;
    }
    if (parentName.trim().length < 2) {
      setErrorMsg('Please enter the parent or guardian name.');
      return;
    }
    if (phone.trim().length < 7) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }

    setSubmitting(true);
    const formattedMessage = `Student: ${studentName} (Age ${age}) | Parent/Guardian: ${parentName} | Notes: ${
      message || 'No additional notes'
    }`;

    try {
      if (contact.formspreeEndpoint) {
        const res = await fetch(contact.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            studentName,
            age,
            parentName,
            phone,
            email,
            preferredClass,
            preferredBranch,
            message,
          }),
        });
        if (!res.ok) throw new Error('Formspree submission failed');
      } else {
        // Fallback to local Express API when Formspree endpoint is not yet configured
        await api.submitEnquiry({
          name: `${studentName} (Parent: ${parentName})`,
          phone,
          email,
          classInterest: preferredClass,
          branch: preferredBranch,
          message: formattedMessage,
        });
      }

      setSuccessMsg(
        'Application submitted! Thank you—our branch coordinator will contact you shortly. You can also send this application directly via WhatsApp below.'
      );
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Could not submit form right now. Please use "Send via WhatsApp" or Call us directly.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="py-20 sm:py-28 px-4 sm:px-6 bg-stage-bg">
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-stage-gold font-semibold">
            Admissions & Enquiries
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-stage-ivory">
            Contact & Application
          </h2>
          <p className="text-stage-muted text-sm sm:text-base max-w-2xl mx-auto">
            Reach out directly by phone, WhatsApp, or email, or submit an admission application
            below.
          </p>
        </div>

        {/* Top: Contact Buttons: Call & WhatsApp */}
        <div className="grid sm:grid-cols-2 gap-4">
          <a
            href={telHref}
            className="flex flex-col items-center justify-center gap-2 p-6 rounded-2xl border border-stage-gold/40 bg-stage-card hover:border-stage-gold hover:-translate-y-0.5 transition text-center shadow-lg"
          >
            <span className="w-12 h-12 rounded-full bg-stage-gold text-stage-bg flex items-center justify-center">
              <Phone className="w-5 h-5" />
            </span>
            <span className="font-display text-lg font-bold text-stage-ivory">Call Us</span>
            <span className="text-xs text-stage-muted">
              {contact.phone}
              {contact.secondaryPhone ? ` • ${contact.secondaryPhone}` : ''}
            </span>
          </a>

          <a
            href={generalWaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-2 p-6 rounded-2xl border border-emerald-500/40 bg-emerald-950/35 hover:border-emerald-400 hover:-translate-y-0.5 transition text-center shadow-lg"
          >
            <span className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center">
              <MessageCircle className="w-5 h-5" />
            </span>
            <span className="font-display text-lg font-bold text-stage-ivory">WhatsApp</span>
            <span className="text-xs text-emerald-300">Instant Chat</span>
          </a>
        </div>

        {/* Social Media Icon Links: Instagram, YouTube, Facebook */}
        <div className="flex items-center justify-center gap-4">
          <a
            href={contact.socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-stage-card border border-white/10 text-stage-ivory hover:text-stage-gold hover:border-stage-gold transition text-xs font-medium"
          >
            <Instagram className="w-4 h-4" />
            <span>Instagram</span>
          </a>
          <a
            href={contact.socialLinks.youtube}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-stage-card border border-white/10 text-stage-ivory hover:text-stage-gold hover:border-stage-gold transition text-xs font-medium"
          >
            <Youtube className="w-4 h-4" />
            <span>YouTube</span>
          </a>
        </div>

        {/* Admission Application Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-stage-border bg-stage-card p-6 sm:p-10 space-y-5 shadow-2xl"
        >
          <h3 className="font-display text-2xl font-bold text-stage-gold">
            Admission Application Form
          </h3>

          {successMsg && (
            <div className="flex items-start gap-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 p-4 text-sm text-emerald-200">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div className="rounded-xl bg-rose-500/15 border border-rose-500/40 p-4 text-sm text-rose-200">
              {errorMsg}
            </div>
          )}

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="app-student-name" className="block text-xs text-stage-muted mb-1.5">
                Student Name *
              </label>
              <input
                id="app-student-name"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Full name of student"
                className="w-full rounded-xl bg-stage-bg border border-white/15 px-4 py-3 text-sm text-stage-ivory focus:border-stage-gold focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="app-age" className="block text-xs text-stage-muted mb-1.5">
                Age *
              </label>
              <input
                id="app-age"
                required
                type="number"
                min={3}
                max={85}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="e.g. 10"
                className="w-full rounded-xl bg-stage-bg border border-white/15 px-4 py-3 text-sm text-stage-ivory focus:border-stage-gold focus:outline-none"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="app-parent-name" className="block text-xs text-stage-muted mb-1.5">
                Parent / Guardian Name *
              </label>
              <input
                id="app-parent-name"
                required
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                placeholder="Parent or guardian name"
                className="w-full rounded-xl bg-stage-bg border border-white/15 px-4 py-3 text-sm text-stage-ivory focus:border-stage-gold focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="app-phone" className="block text-xs text-stage-muted mb-1.5">
                Phone Number *
              </label>
              <input
                id="app-phone"
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 94403 91307"
                className="w-full rounded-xl bg-stage-bg border border-white/15 px-4 py-3 text-sm text-stage-ivory focus:border-stage-gold focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="app-email" className="block text-xs text-stage-muted mb-1.5">
                Email Address *
              </label>
              <input
                id="app-email"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl bg-stage-bg border border-white/15 px-4 py-3 text-sm text-stage-ivory focus:border-stage-gold focus:outline-none"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="app-class" className="block text-xs text-stage-muted mb-1.5">
                Preferred Dance Class *
              </label>
              <select
                id="app-class"
                required
                value={preferredClass}
                onChange={(e) => setPreferredClass(e.target.value)}
                className="w-full rounded-xl bg-stage-bg border border-white/15 px-4 py-3 text-sm text-stage-ivory focus:border-stage-gold focus:outline-none"
              >
                {academyConfig.classes.map((cls) => (
                  <option key={cls.slug} value={cls.title}>
                    {cls.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="app-branch" className="block text-xs text-stage-muted mb-1.5">
                Preferred Branch *
              </label>
              <select
                id="app-branch"
                required
                value={preferredBranch}
                onChange={(e) => setPreferredBranch(e.target.value)}
                className="w-full rounded-xl bg-stage-bg border border-white/15 px-4 py-3 text-sm text-stage-ivory focus:border-stage-gold focus:outline-none"
              >
                {academyConfig.branches.map((b) => (
                  <option key={b.slug} value={b.place}>
                    {b.place}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="app-message" className="block text-xs text-stage-muted mb-1.5">
              Message (Prior experience, preferred batch timing, questions)
            </label>
            <textarea
              id="app-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Optional notes or questions..."
              className="w-full rounded-xl bg-stage-bg border border-white/15 px-4 py-3 text-sm text-stage-ivory focus:border-stage-gold focus:outline-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-stage-gold px-6 py-3.5 text-sm font-bold text-stage-bg hover:bg-stage-gold-light transition shadow-lg disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              {submitting ? 'Submitting Application...' : 'Submit Application'}
            </button>

            <a
              href={buildApplicationWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white hover:bg-emerald-500 transition shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              Send via WhatsApp
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
