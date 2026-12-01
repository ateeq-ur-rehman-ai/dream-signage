import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { NAVIGATION_ITEMS } from '../data/navigation';
import { BUSINESS_INFO } from '../data/siteContent';
import type { PageRoute } from '../types';
import { buildWhatsAppUrl } from '../utils/orderCalculator';

interface FooterProps {
  currentPath: PageRoute;
  onNavigate: (path: PageRoute) => void;
}

export function Footer({ currentPath, onNavigate }: FooterProps) {
  const whatsappHref = buildWhatsAppUrl(
    'Hello Dream Signage, I would like to discuss a signage or branding project.'
  );

  const handleNavClick = (e: React.MouseEvent, path: PageRoute) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="border-t border-white/10 bg-[#16171A] text-[#F5F3EF]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => handleNavClick(e, '/')}
              className="inline-flex items-center text-white"
            >
              <span className="font-display text-2xl font-extrabold tracking-tight">
                Dream Signage<span className="text-[#F47735]">.</span>
              </span>
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-[#A7A9AC]">
              Signage, branding, interior, and printing solutions in Karachi since{' '}
              {BUSINESS_INFO.established}. From concept and site survey to fabrication and
              installation.
            </p>
            <div className="pt-1">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#F47735] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#df6322]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Our Team</span>
              </a>
            </div>
          </div>

          {/* Exact 7-Page Footer Navigation Sequence */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-semibold tracking-wide text-white">
              Navigation
            </h2>
            <ul className="space-y-2.5">
              {NAVIGATION_ITEMS.map((item) => {
                const isActive = currentPath === item.path;
                return (
                  <li key={item.path}>
                    <a
                      href={item.path}
                      onClick={(e) => handleNavClick(e, item.path)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`text-sm transition-colors ${
                        item.isPrimaryCta
                          ? 'font-semibold text-[#F47735] hover:text-[#ff9257]'
                          : isActive
                          ? 'font-medium text-white'
                          : 'text-[#A7A9AC] hover:text-white'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-semibold tracking-wide text-white">
              Contact Details
            </h2>
            <ul className="space-y-3 text-sm text-[#A7A9AC]">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F47735]" aria-hidden="true" />
                <div>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="text-[#F5F3EF] transition-colors hover:text-[#F47735]"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                  <span className="block text-xs text-[#A7A9AC]">Phone &amp; WhatsApp</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F47735]" aria-hidden="true" />
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="break-all text-[#F5F3EF] transition-colors hover:text-[#F47735]"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F47735]" aria-hidden="true" />
                <span>
                  {BUSINESS_INFO.address} P.O. Box {BUSINESS_INFO.poBox}.
                </span>
              </li>
            </ul>
          </div>

          {/* Social Profiles (Handles displayed honestly pending verified URLs) */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-sm font-semibold tracking-wide text-white">
              Social Profiles
            </h2>
            <ul className="space-y-2.5 text-sm text-[#A7A9AC]">
              {BUSINESS_INFO.socials.map((social) => (
                <li key={social.platform} className="flex flex-col">
                  <span className="text-xs text-[#A7A9AC]">{social.platform}</span>
                  <span className="font-medium text-[#F5F3EF]">{social.handle}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-[#A7A9AC] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. Nazimabad, Karachi, Pakistan.
          </p>
          <p>
            Illustrative previews, pricing formulas, and brand kit approvals are subject to client
            confirmation before final publication.
          </p>
        </div>
      </div>
    </footer>
  );
}
