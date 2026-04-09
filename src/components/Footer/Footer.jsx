import { MapPin, Mail, Phone } from 'lucide-react';
import { AppStoreButton } from '../ui/app-store-button';
import { PlayStoreButton } from '../ui/play-store-button';
import { content } from '../../data/content';

export default function Footer() {
  const { address, email, phone, copyright, poweredBy, social, appLinks } = content.footer;

  return (
    <footer className="bg-white border-t border-border">
      <div className="max-w-7xl mx-auto px-6">

        {/* Main grid */}
        <div className="grid md:grid-cols-[1.5fr_1fr_1fr] gap-10 py-14 border-b border-border">

          {/* Company Info */}
          <div className="flex flex-col gap-5">
            <a href="/">
              <img
                src="/assets/logo/webill365xppcbank-logo.svg"
                alt="WeBill365 x PPCBank"
                className="h-7 w-auto"
              />
            </a>
            <p className="text-sm leading-relaxed max-w-xs text-text-muted">
              Perfect solution for billing & collection. Streamline your payment process with virtual accounts.
            </p>
            <a
              href={social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="mt-1 inline-block hover:opacity-70 transition-opacity"
            >
              <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" className="text-[#1877F2]">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-5">
            <h4 className="text-sm font-semibold text-text-heading uppercase tracking-wider">Contact</h4>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2.5 text-sm text-text-muted">
                <MapPin size={15} className="mt-0.5 flex-shrink-0 text-text-muted" />
                <span>{address}</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm">
                <Mail size={15} className="flex-shrink-0 text-text-muted" />
                <a href={`mailto:${email}`} className="text-text-muted hover:text-primary transition-colors">{email}</a>
              </li>
              <li className="flex items-center gap-2.5 text-sm">
                <Phone size={15} className="flex-shrink-0 text-text-muted" />
                <a href={`tel:${phone}`} className="text-text-muted hover:text-primary transition-colors">{phone}</a>
              </li>
            </ul>
          </div>

          {/* Download App */}
          <div className="flex flex-col gap-5">
            <h4 className="text-sm font-semibold text-text-heading uppercase tracking-wider">Download App</h4>
            <div className="flex flex-col gap-3 w-44">
              <a href={appLinks.appStore}>
                <AppStoreButton className="w-full" />
              </a>
              <a href={appLinks.playStore}>
                <PlayStoreButton className="w-full" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-6 text-xs text-text-muted">
          <p>{copyright}</p>
          <span>{poweredBy}</span>
        </div>
      </div>
    </footer>
  );
}
