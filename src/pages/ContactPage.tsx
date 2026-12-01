import { useState } from 'react';
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  Hero3DSignSlab,
  Hero3DTextBlock,
  Hero3DWrapper,
} from '../components/Hero3DStage';
import { BUSINESS_INFO } from '../data/siteContent';
import type { PageRoute } from '../types';
import { buildWhatsAppUrl } from '../utils/orderCalculator';

interface ContactPageProps {
  onNavigate: (path: PageRoute) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [preparedLink, setPreparedLink] = useState<string | null>(null);

  const errors = {
    fullName: !fullName.trim() ? 'Full name is required.' : null,
    contactInfo: !contactInfo.trim() ? 'Email or phone number is required.' : null,
    subject: !subject.trim() ? 'Subject is required.' : null,
    message: !message.trim() ? 'Please enter your message.' : null,
  };

  const hasErrors = Object.values(errors).some(Boolean);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (hasErrors) return;

    const formatted = [
      'Hello Dream Signage,',
      '',
      'I am reaching out via the website contact form:',
      '',
      `Name: ${fullName.trim()}`,
      `Email / Phone: ${contactInfo.trim()}`,
      `Subject: ${subject.trim()}`,
      `Message: ${message.trim()}`,
    ].join('\n');

    const url = buildWhatsAppUrl(formatted);
    setPreparedLink(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hello Dream Signage, I would like to discuss a signage or branding project.'
  );

  return (
    <div>
      {/* A. 3D Architectural Hero */}
      <Hero3DWrapper className="py-16 sm:py-22">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Hero3DTextBlock className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#F47735]">Contact Dream Signage</p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white text-balance sm:text-5xl">
              LET&apos;S TALK ABOUT YOUR PROJECT
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#C8CACD] sm:text-lg">
              Have a signage, branding or printing requirement? Get in touch with our team to
              discuss your project.
            </p>
          </Hero3DTextBlock>
          <div className="lg:col-span-5">
            <Hero3DSignSlab
              metricLabel="NAZIMABAD · KARACHI"
              title="+92 345 8866688"
              subtitle="Direct Phone, WhatsApp & Site Survey Scheduling"
            />
          </div>
        </div>
      </Hero3DWrapper>

      {/* B, C, D, E. Contact Details, Location, Socials & Form */}
      <section className="bg-[#F5F3EF] py-14 text-[#202124] sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Column: Verified Business Details & Location */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-[#202124]/10 bg-white p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#202124]">
                Direct Contact Details
              </h2>
              <ul className="mt-5 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#F47735]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#4A4D52]">Phone</p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-0.5 inline-block font-semibold text-[#202124] hover:text-[#F47735]"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <MessageCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#F47735]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#4A4D52]">WhatsApp</p>
                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block font-semibold text-[#202124] hover:text-[#F47735]"
                    >
                      {BUSINESS_INFO.whatsappDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#F47735]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#4A4D52]">Email</p>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="mt-0.5 inline-block break-all font-semibold text-[#202124] hover:text-[#F47735]"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#F47735]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#4A4D52]">Office Address</p>
                    <p className="mt-0.5 leading-relaxed text-[#202124]">
                      {BUSINESS_INFO.address}
                    </p>
                    <p className="mt-1 text-xs text-[#4A4D52]">
                      P.O. Box: {BUSINESS_INFO.poBox}
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Social Media Handles */}
            <div className="rounded-xl border border-[#202124]/10 bg-white p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#202124]">Social Profiles</h2>
              <p className="mt-1 text-xs text-[#4A4D52]">
                Official handles provided by Dream Signage (direct profile URLs pending final
                confirmation).
              </p>
              <dl className="mt-4 divide-y divide-[#202124]/10 text-sm">
                {BUSINESS_INFO.socials.map((item) => (
                  <div key={item.platform} className="flex items-center justify-between py-3">
                    <dt className="font-medium text-[#4A4D52]">{item.platform}</dt>
                    <dd className="font-semibold text-[#202124]">{item.handle}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Column: Compact Contact Form (WhatsApp Inquiry Fallback) */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#202124]/10 bg-white p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[#202124]">
                Send an Inquiry
              </h2>
              <p className="mt-2 text-sm text-[#4A4D52]">
                Fill in your inquiry details below. Submitting prepares your message in WhatsApp so
                you can review and send it directly to our team.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="contact-full-name"
                    className="block text-sm font-medium text-[#202124]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-full-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1.5 h-11 w-full rounded-md border border-[#202124]/20 bg-white px-3.5 text-sm text-[#202124] focus:border-[#F47735] focus:outline-none"
                  />
                  {submitted && errors.fullName && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email-phone"
                    className="block text-sm font-medium text-[#202124]"
                  >
                    Email or Phone Number *
                  </label>
                  <input
                    id="contact-email-phone"
                    type="text"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="e.g., +92 300 0000000 or name@company.com"
                    className="mt-1.5 h-11 w-full rounded-md border border-[#202124]/20 bg-white px-3.5 text-sm text-[#202124] focus:border-[#F47735] focus:outline-none"
                  />
                  {submitted && errors.contactInfo && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.contactInfo}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-[#202124]"
                  >
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g., Storefront 3D LED signage or site survey"
                    className="mt-1.5 h-11 w-full rounded-md border border-[#202124]/20 bg-white px-3.5 text-sm text-[#202124] focus:border-[#F47735] focus:outline-none"
                  />
                  {submitted && errors.subject && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#202124]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your project, location, and timeline..."
                    className="mt-1.5 w-full rounded-md border border-[#202124]/20 bg-white px-3.5 py-2.5 text-sm text-[#202124] focus:border-[#F47735] focus:outline-none"
                  />
                  {submitted && errors.message && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#F47735] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#df6322]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Continue Inquiry on WhatsApp</span>
                </button>

                {preparedLink && (
                  <div className="rounded-lg border border-[#202124]/15 bg-[#F5F3EF] p-4 text-xs text-[#202124]">
                    <p className="font-semibold">
                      Your message has been prepared for WhatsApp.
                    </p>
                    <p className="mt-1 text-[#4A4D52]">
                      Please review and press Send inside WhatsApp. If it did not open in a new
                      tab, click below:
                    </p>
                    <a
                      href={preparedLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 font-semibold text-[#F47735] hover:underline"
                    >
                      <span>Open Message in WhatsApp</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* F. Final CTA */}
      <section className="bg-[#202124] py-16 text-[#F5F3EF]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white text-balance">
              READY TO CONFIGURE YOUR SIGNAGE?
            </h2>
            <p className="mt-2 text-sm text-[#C8CACD] sm:text-base">
              Use our interactive signage configurator or message us directly on WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#F47735] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#df6322] whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp +92 345 8866688</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/order')}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/25 bg-[#292B2E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#F47735] whitespace-nowrap shrink-0"
            >
              <span>Order Now</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
