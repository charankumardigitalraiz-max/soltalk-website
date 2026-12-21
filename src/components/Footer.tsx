import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string) => void;
  onScrollToSection: (id: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onScrollToSection }) => {
  const handleAnchor = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    if (window.location.pathname !== '/') {
      onNavigate('/');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    onScrollToSection(id);
  };

  return (
    <footer className="mx-auto w-[min(1280px,calc(100%-36px))] border-t border-white/10 pb-8 pt-12 text-[#dcd1e6] sm:w-[min(1280px,calc(100%-48px))] lg:w-[min(1280px,calc(100%-72px))]">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.75fr_0.75fr_1.25fr]">
        {/* Brand */}
        <div>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            aria-label="SolTalk home"
            className="inline-flex items-center transition hover:opacity-90"
          >
            <img
              src="/assets/soltalk-logo.png"
              alt="SolTalk"
              className="h-12 w-auto object-contain"
            />
          </a>
          <p className="mt-4 max-w-[280px] text-[12.5px] leading-relaxed text-[#cfc0dc]">
            Good friends show up in every way. Private chat, audio calls, and HD video inside the SolTalk mobile app.
          </p>
        </div>

        {/* Explore */}
        <div>
          <h4 className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#f0d473]">
            Explore
          </h4>
          <ul className="mt-4 space-y-2.5 text-[12.5px] font-semibold text-[#e4d9ef]">
            <li>
              <a href="#modes" onClick={(e) => handleAnchor(e, 'modes')} className="hover:text-[#f0d473]">
                Ways to talk
              </a>
            </li>
            <li>
              <a href="#friendship" onClick={(e) => handleAnchor(e, 'friendship')} className="hover:text-[#f0d473]">
                The friend part
              </a>
            </li>
            <li>
              <a href="#about" onClick={(e) => handleAnchor(e, 'about')} className="hover:text-[#f0d473]">
                Before you explore
              </a>
            </li>
            <li>
              <a href="#faq" onClick={(e) => handleAnchor(e, 'faq')} className="hover:text-[#f0d473]">
                Questions
              </a>
            </li>
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h4 className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#f0d473]">
            Policies
          </h4>
          <ul className="mt-4 space-y-2.5 text-[12.5px] font-semibold text-[#e4d9ef]">
            <li>
              <a
                href="/safety"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/safety');
                }}
                className="hover:text-[#f0d473]"
              >
                Safety Guidelines
              </a>
            </li>
            <li>
              <a
                href="/child-safety"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/child-safety');
                }}
                className="hover:text-[#f0d473]"
              >
                Child Safety (18+)
              </a>
            </li>
            <li>
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/privacy-policy');
                }}
                className="hover:text-[#f0d473]"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="/terms-and-conditions"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/terms-and-conditions');
                }}
                className="hover:text-[#f0d473]"
              >
                Terms &amp; Conditions
              </a>
            </li>
          </ul>
        </div>

        {/* Reach Us */}
        <div>
          <h4 className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#f0d473]">
            Reach Us
          </h4>
          <address className="mt-4 space-y-3 not-italic text-[12.5px] leading-relaxed text-white">
            <p className="flex items-start gap-2.5">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-[#f0d473]/20 text-[#ffe06b]">
                <MapPin className="h-3.5 w-3.5" />
              </span>
              <span className="font-medium text-white">
                Sy.No-1051/P, &amp;1060, Manjeera Retail Holdings,
                <br />
                Kukatpally, Tirumalagiri,
                <br />
                Hyderabad- 500072, Telangana
              </span>
            </p>
            <a
              href="mailto:info@zunoteksolutions.com"
              className="flex items-center gap-2.5 font-semibold text-white transition hover:text-[#ffe06b]"
            >
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-[#ff175c]/25 text-[#ff6696]">
                <Mail className="h-3.5 w-3.5" />
              </span>
              info@zunoteksolutions.com
            </a>
            <a
              href="tel:9392687504"
              className="flex items-center gap-2.5 font-semibold text-white transition hover:text-[#ffe06b]"
            >
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-[#7b33ff]/30 text-[#c4a1ff]">
                <Phone className="h-3.5 w-3.5" />
              </span>
              9392687504
            </a>
          </address>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-5 text-[10px] font-bold tracking-[0.04em] text-[#b8a6c8] sm:flex-row sm:items-center">
        <span>
          © {new Date().getFullYear()} SOLTALK · ZUNO TEK SOLUTIONS PRIVATE LIMITED · Designed by{' '}
          <strong className="text-[#f0d473]">DigitalRaiz Creative Solutions</strong>
        </span>
        <a
          href="#top"
          onClick={(e) => handleAnchor(e, 'top')}
          className="text-[#dcd1e6] hover:text-[#f0d473]"
        >
          BACK TO TOP ↑
        </a>
      </div>
    </footer>
  );
};
