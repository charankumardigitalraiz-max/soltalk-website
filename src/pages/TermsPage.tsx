import React from 'react';
import { ArrowRight, FileText, KeyRound, Scale, UserCheck, Users } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import {
  APP_NAME,
  DOMAIN,
  ENTITY_NAME,
  PolicyContactBlock,
  PolicyLayout,
} from '../components/PolicyLayout';

interface TermsPageProps {
  onNavigate: (path: string) => void;
}

const HIGHLIGHTS = [
  { icon: UserCheck, title: 'Eligibility Requirements', desc: 'You must be at least 18 years old and legally competent to enter into these terms and use our application.', accent: 'from-[#ff175c] to-[#7b33ff]' },
  { icon: Users, title: 'Community Code of Conduct', desc: 'Harassment, hate speech, spam, non-consensual media sharing, and abusive audio/video behaviors are strictly banned.', accent: 'from-[#7b33ff] to-[#4f46e5]' },
  { icon: KeyRound, title: 'Account Security', desc: 'Users are responsible for maintaining the confidentiality of their phone login sessions, credentials, and profile accounts.', accent: 'from-[#2b8a8f] to-[#7b33ff]' },
  { icon: Scale, title: 'Fair Usage & Disclaimers', desc: 'Our voice calling, video communication channels, and live room features are provided on an "as is" and "as available" basis.', accent: 'from-[#f0d473] to-[#ff175c]' },
];

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigate }) => (
  <PolicyLayout currentRoute="/terms-and-conditions" onNavigate={onNavigate}>
    <article className="mt-8 space-y-10">
      <Reveal variant="up">
        <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#3b1c47] via-[#23142e] to-[#1f1229] p-8 text-[#fff8eb] shadow-[0_24px_60px_-18px_rgba(10,4,16,0.65)] sm:p-11">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#ff175c]/20 blur-3xl" />
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#f0d473]/30 bg-[#f0d473]/10 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#f0d473]">
              <FileText className="h-3.5 w-3.5" />
              Terms of Service
            </div>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-5xl">
              Terms &amp; <em className="not-italic text-[#f0d473]">Conditions.</em>
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#dcd1e6] sm:text-base">
              Please review the universal terms of service governing your use of {APP_NAME} operated by {ENTITY_NAME}.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-white/12 bg-white/[0.05] p-6 backdrop-blur-md transition hover:-translate-y-1 hover:border-[#7b33ff]/50"
              >
                <span className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${item.accent} text-white shadow-md`}>
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <h2 className="mt-4 font-display text-lg font-semibold text-[#fff8eb]">{item.title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#dcd1e6]">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </Reveal>

      <Reveal variant="zoom">
        <div className="rounded-3xl border border-white/15 bg-white/[0.05] p-7 backdrop-blur-xl sm:p-9">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="font-display text-2xl font-semibold text-[#fff8eb] sm:text-3xl">
              Universal terms &amp; acceptable use
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/privacy-policy')}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#f0d473] hover:text-[#ff175c]"
            >
              Read Privacy Policy
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#dcd1e6]">
            <div className="rounded-2xl border border-white/12 bg-[#1f1229]/70 p-5">
              <h3 className="font-display text-base font-semibold text-[#fff8eb]">1. Agreement to Terms &amp; Applicable Scope</h3>
              <p className="mt-1.5">By accessing or using {APP_NAME} or {DOMAIN} operated by {ENTITY_NAME}, you agree to comply with and be bound by these Terms and Conditions. If you do not agree to all terms, you must not access or use any of our platforms.</p>
            </div>
            <div className="rounded-2xl border border-white/12 bg-[#1f1229]/70 p-5">
              <h3 className="font-display text-base font-semibold text-[#fff8eb]">2. User Eligibility &amp; Representation</h3>
              <p className="mt-1.5">You represent and warrant that you are at least 18 years of age. {APP_NAME} strictly prohibits registration or usage by anyone under 18. By using our services, you confirm that you have the right, authority, and legal capacity to enter into this agreement.</p>
            </div>
            <div className="rounded-2xl border border-white/12 bg-[#1f1229]/70 p-5">
              <h3 className="font-display text-base font-semibold text-[#fff8eb]">3. Acceptable Use &amp; Conduct</h3>
              <p className="mt-1.5">All users across {APP_NAME} must conduct themselves respectfully. The following behaviors are strictly forbidden and will result in immediate termination:</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-5">
                <li>Posting, sharing, or transmitting abusive, defamatory, obscene, pornographic, or non-consensual content;</li>
                <li>Any harassment, stalking, hate speech, bullying, extortion, or intimidation during chats, audio calls, or video rooms;</li>
                <li>Any solicitation, unlawful commercial advertising, or fraudulent activity;</li>
                <li>Impersonating another person or creating fake identities to mislead others;</li>
                <li>Any behavior that endangers minors or violates child protection statutes (such violations will be immediately reported to law enforcement agencies).</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/12 bg-[#1f1229]/70 p-5">
              <h3 className="font-display text-base font-semibold text-[#fff8eb]">4. Virtual Coins, In-App Purchases &amp; Recharges</h3>
              <p className="mt-1.5">Certain features within {APP_NAME} (such as gifts, private calling minutes, or premium memberships) may involve virtual credits or recharge packs. Virtual coins are non-transferable, possess no real-world currency value, and are final upon purchase unless required by statutory consumer law.</p>
            </div>
            <div className="rounded-2xl border border-white/12 bg-[#1f1229]/70 p-5">
              <h3 className="font-display text-base font-semibold text-[#fff8eb]">5. Intellectual Property Rights</h3>
              <p className="mt-1.5">All trademarks, software source code, branding, logos, domain names, UI designs, and audio-visual assets associated with {ENTITY_NAME} and {APP_NAME} are the exclusive property of {ENTITY_NAME} and its licensors. You may not copy, reverse engineer, or exploit any portion without explicit written permission.</p>
            </div>
            <div className="rounded-2xl border border-white/12 bg-[#1f1229]/70 p-5">
              <h3 className="font-display text-base font-semibold text-[#fff8eb]">6. Account Termination &amp; Suspension</h3>
              <p className="mt-1.5">We reserve the right to suspend, terminate, or ban accounts across {APP_NAME} or our web portals at our sole discretion, without prior notice, if you breach these terms or compromise community safety.</p>
            </div>
            <div className="rounded-2xl border border-white/12 bg-[#1f1229]/70 p-5">
              <h3 className="font-display text-base font-semibold text-[#fff8eb]">7. Contact &amp; Legal Notices</h3>
              <p className="mt-1.5">For legal inquiries, dispute notices, or terms clarification concerning {APP_NAME}:</p>
            </div>
          </div>
          <PolicyContactBlock label="Legal Notice Contact" />
        </div>
      </Reveal>
    </article>
  </PolicyLayout>
);
