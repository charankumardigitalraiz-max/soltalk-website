import React from 'react';
import { ArrowLeft, Mail, MapPin, Phone } from 'lucide-react';

export const APP_NAME = 'SolTalk';
export const ENTITY_NAME = 'ZUNO TEK SOLUTIONS PRIVATE LIMITED';
export const DOMAIN = 'zunoteksolutions.com';
export const ADDRESS =
  'Sy.No-1051/P, &1060, Manjeera Retail Holdings, Kukatpally, Tirumalagiri, Hyderabad- 500072, Telangana';
export const EMAIL = 'info@zunoteksolutions.com';
export const PHONE = '9392687504';

export type PolicyRoute =
  | '/child-safety'
  | '/privacy-policy'
  | '/terms-and-conditions'
  | '/safety';

const NAV_ITEMS: { route: PolicyRoute; label: string }[] = [
  { route: '/safety', label: 'Safety' },
  { route: '/child-safety', label: 'Child Safety' },
  { route: '/privacy-policy', label: 'Privacy Policy' },
  { route: '/terms-and-conditions', label: 'Terms & Conditions' },
];

interface PolicyLayoutProps {
  currentRoute: PolicyRoute;
  onNavigate: (path: string) => void;
  children: React.ReactNode;
}

export const PolicyContactBlock: React.FC<{ label: string }> = ({ label }) => (
  <div className="mt-8 rounded-2xl border border-[#7b33ff]/30 bg-gradient-to-br from-[#2b173c]/90 to-[#1f1229]/95 p-6 text-sm text-[#fff8eb] backdrop-blur-md">
    <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#f0d473]">
      {label}
    </p>
    <p className="mt-2 font-display text-base font-bold text-[#fff8eb]">{ENTITY_NAME}</p>
    <div className="mt-3 space-y-2 text-xs text-[#dcd1e6]">
      <p className="flex items-start gap-2">
        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff175c]" />
        <span>{ADDRESS}</span>
      </p>
      <p className="flex items-center gap-2">
        <Mail className="h-3.5 w-3.5 shrink-0 text-[#ff175c]" />
        <a href={`mailto:${EMAIL}`} className="font-semibold text-[#fff8eb] hover:text-[#f0d473]">
          {EMAIL}
        </a>
      </p>
      <p className="flex items-center gap-2">
        <Phone className="h-3.5 w-3.5 shrink-0 text-[#ff175c]" />
        <a href={`tel:${PHONE}`} className="font-semibold text-[#fff8eb] hover:text-[#f0d473]">
          {PHONE}
        </a>
      </p>
    </div>
  </div>
);

export const PolicyLayout: React.FC<PolicyLayoutProps> = ({
  currentRoute,
  onNavigate,
  children,
}) => (
  <main className="relative overflow-hidden bg-[radial-gradient(ellipse_60%_50%_at_15%_10%,rgba(255,23,92,0.16),transparent_65%),radial-gradient(ellipse_60%_50%_at_85%_20%,rgba(123,51,255,0.22),transparent_68%),#1f1229] text-[#fff8eb]">
    <div className="mx-auto w-[min(1040px,calc(100%-40px))] pb-16 pt-24 sm:w-[min(1040px,calc(100%-64px))] sm:pt-28 md:pr-20">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-xs font-bold text-[#fff8eb] backdrop-blur-md transition hover:border-[#f0d473]/60 hover:bg-white/[0.12]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#ff175c]" />
          Back to Home
        </button>

        <nav className="flex flex-wrap gap-2" aria-label="Policy navigation">
          {NAV_ITEMS.map((item) => {
            const active = item.route === currentRoute;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigate(item.route)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  active
                    ? 'bg-gradient-to-r from-[#ff175c] to-[#7b33ff] text-white shadow-[0_6px_18px_rgba(255,23,92,0.35)]'
                    : 'border border-white/15 bg-white/[0.05] text-[#dcd1e6] hover:border-[#7b33ff]/60 hover:text-[#f0d473]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {children}
    </div>
  </main>
);
