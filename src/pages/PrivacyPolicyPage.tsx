import React from 'react';
import { ArrowRight, EyeOff, Lock, SlidersHorizontal, UserCog } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import {
  APP_NAME,
  DOMAIN,
  ENTITY_NAME,
  PolicyContactBlock,
  PolicyLayout,
} from '../components/PolicyLayout';

interface PrivacyPolicyPageProps {
  onNavigate: (path: string) => void;
}

const HIGHLIGHTS = [
  { icon: Lock, title: 'Data Encryption', desc: 'Industry-standard TLS encryption in transit and AES-256 at rest safeguard your personal information across all our applications.', accent: 'from-[#2b8a8f] to-[#7b33ff]' },
  { icon: SlidersHorizontal, title: 'Privacy By Design', desc: 'You control what is shared. We give you granular settings over profile visibility, audio/video settings, and communications.', accent: 'from-[#ff175c] to-[#7b33ff]' },
  { icon: EyeOff, title: 'No Data Brokering', desc: 'We never sell or rent your personal information to third-party data brokers or advertisers across any of our platforms.', accent: 'from-[#7b33ff] to-[#d962a8]' },
  { icon: UserCog, title: 'Your Rights & Access', desc: 'You can request data export, modification, or account deletion across our application at any time.', accent: 'from-[#f0d473] to-[#ff175c]' },
];

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onNavigate }) => (
  <PolicyLayout currentRoute="/privacy-policy" onNavigate={onNavigate}>
    <article className="mt-8 space-y-10">
      <Reveal variant="up">
        <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#3b1c47] via-[#23142e] to-[#1f1229] p-8 text-[#fff8eb] shadow-[0_24px_60px_-18px_rgba(10,4,16,0.65)] sm:p-11">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#7b33ff]/25 blur-3xl" />
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#f0d473]/30 bg-[#f0d473]/10 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#f0d473]">
              <Lock className="h-3.5 w-3.5" />
              Last updated: November 2026
            </div>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-5xl">
              Privacy <em className="not-italic text-[#f0d473]">Policy.</em>
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#dcd1e6] sm:text-base">
              This Privacy Policy applies universally to all software, mobile applications, websites, audio/video rooms, APIs, and digital services operated by {ENTITY_NAME} for {APP_NAME}.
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
              How we collect, use &amp; protect data
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/terms-and-conditions')}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#f0d473] hover:text-[#ff175c]"
            >
              Read Terms &amp; Conditions
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#dcd1e6]">
            <div className="rounded-2xl border border-white/12 bg-[#1f1229]/70 p-5">
              <h3 className="font-display text-base font-semibold text-[#fff8eb]">1. Scope of This Policy</h3>
              <p className="mt-1.5">This Privacy Policy governs the collection, processing, storage, and transfer of personal data by {ENTITY_NAME} (collectively referred to as &quot;Company&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) when you access or use {APP_NAME} — our voice, audio rooms, and live HD video calling platform — as well as {DOMAIN}, associated subdomains, client portals, APIs, and customer support channels.</p>
            </div>
            <div className="rounded-2xl border border-white/12 bg-[#1f1229]/70 p-5">
              <h3 className="font-display text-base font-semibold text-[#fff8eb]">2. Information We Collect</h3>
              <ul className="mt-2 list-disc space-y-2 pl-5">
                <li><strong className="text-[#fff8eb]">Account &amp; Profile Information:</strong> Phone number, email address, display name, age/birthdate (to strictly enforce 18+ eligibility), profile pictures, biographical details, and language/topic preferences.</li>
                <li><strong className="text-[#fff8eb]">Communication &amp; Interactions:</strong> Encrypted text chat messages, real-time audio/video signaling metadata, gift logs, and connection histories necessary to deliver live calls and rooms.</li>
                <li><strong className="text-[#fff8eb]">Device &amp; Technical Data:</strong> Operating system, app version, unique device identifiers, IP address, connection telemetry, and crash logs to monitor stability and prevent fraud.</li>
                <li><strong className="text-[#fff8eb]">Verification Data:</strong> Selfie checks or photo verification where required to guarantee genuine human users and eliminate fake profiles or bots.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/12 bg-[#1f1229]/70 p-5">
              <h3 className="font-display text-base font-semibold text-[#fff8eb]">3. How We Use Your Information</h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-5">
                <li>Provide core audio/video calling rooms, 1-on-1 calls, and messaging features;</li>
                <li>Authenticate your identity and manage application security;</li>
                <li>Enforce strict community safety standards and prevent harassment, impersonation, or abuse;</li>
                <li>Deliver customer support and respond to user requests;</li>
                <li>Comply with applicable statutory and regulatory obligations.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/12 bg-[#1f1229]/70 p-5">
              <h3 className="font-display text-base font-semibold text-[#fff8eb]">4. Information Sharing &amp; Disclosure</h3>
              <p className="mt-1.5">We never sell or rent your personal information to third parties. We only share information with:</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-5">
                <li><strong className="text-[#fff8eb]">Infrastructure &amp; Service Providers:</strong> Trusted cloud hosting, real-time media streaming, SMS verification, and payment gateways operating under strict non-disclosure and security covenants;</li>
                <li><strong className="text-[#fff8eb]">Legal Authorities:</strong> When strictly mandated by valid legal process, court orders, or applicable law to protect individual safety or report illegal activity.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/12 bg-[#1f1229]/70 p-5">
              <h3 className="font-display text-base font-semibold text-[#fff8eb]">5. Data Security &amp; Retention</h3>
              <p className="mt-1.5">We maintain physical, technical, and organizational safeguards designed to protect personal data against unauthorized access, loss, or misuse across all our services. User data is retained only for as long as necessary to provide active application services or fulfill legal and regulatory obligations.</p>
            </div>
            <div className="rounded-2xl border border-white/12 bg-[#1f1229]/70 p-5">
              <h3 className="font-display text-base font-semibold text-[#fff8eb]">6. User Rights &amp; Data Deletion</h3>
              <p className="mt-1.5">You have the right to access, update, correct, or request the permanent deletion of your account and personal data from {APP_NAME} at any time. Account deletion requests can be initiated within the app settings or by writing directly to our Grievance Officer.</p>
            </div>
            <div className="rounded-2xl border border-white/12 bg-[#1f1229]/70 p-5">
              <h3 className="font-display text-base font-semibold text-[#fff8eb]">7. Contact Information &amp; Grievance Redressal</h3>
              <p className="mt-1.5">For any privacy questions, data requests, or grievances concerning {APP_NAME}, please contact our designated Grievance Officer:</p>
            </div>
          </div>
          <PolicyContactBlock label="Grievance Officer Details" />
        </div>
      </Reveal>
    </article>
  </PolicyLayout>
);
