import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  Lock,
  Shield,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import {
  APP_NAME,
  ENTITY_NAME,
  PolicyContactBlock,
  PolicyLayout,
} from '../components/PolicyLayout';

interface SafetyPageProps {
  onNavigate: (path: string) => void;
}

const SAFETY_PILLARS = [
  { icon: UserCheck, badge: 'AUTHENTICITY', title: 'Photo & Profile Verification', desc: 'Liveness checks and verification processes ensure authentic profiles across our platform.', accent: 'from-[#ff175c] to-[#7b33ff]' },
  { icon: ShieldAlert, badge: 'REAL-TIME AI', title: 'AI & Keyword Moderation', desc: 'Real-time automated scanning filters harmful text, abusive language, and non-consensual media.', accent: 'from-[#7b33ff] to-[#4f46e5]' },
  { icon: Eye, badge: 'CONTROL', title: 'Granular Privacy Controls', desc: 'Block lists, stealth mode, and profile visibility toggles give you total control.', accent: 'from-[#f0d473] to-[#ff175c]' },
  { icon: Lock, badge: 'ENCRYPTION', title: 'End-to-End Security', desc: 'Encrypted signaling, secure chat transport, and hardened backend APIs keep audio and video interactions private.', accent: 'from-[#2b8a8f] to-[#7b33ff]' },
  { icon: Shield, badge: '24/7 SUPPORT', title: 'Rapid Report & Block', desc: `One-tap reporting in ${APP_NAME} with dedicated human moderators handling escalations.`, accent: 'from-[#ff175c] to-[#d962a8]' },
  { icon: CheckCircle2, badge: 'PROTECTION', title: 'Identity Protection', desc: 'Protection against unauthorized screen recordings, media watermarking, and zero-tolerance impersonation.', accent: 'from-[#7b33ff] to-[#ff175c]' },
];

const TRUST_STEPS = [
  { num: '01', title: 'Profile Creation & 18+ Check', desc: 'Confirm adult eligibility before joining.' },
  { num: '02', title: 'Photo & Liveness Check', desc: 'Verify every profile belongs to a real person.' },
  { num: '03', title: 'Automated Safety Review', desc: 'AI filters check for policy compliance.' },
  { num: '04', title: 'Verified Badge Issued', desc: 'Connect with added confidence and trust.' },
];

export const SafetyPage: React.FC<SafetyPageProps> = ({ onNavigate }) => (
  <PolicyLayout currentRoute="/safety" onNavigate={onNavigate}>
    <article className="mt-8 space-y-10">
      <Reveal variant="up">
        <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#3b1c47] via-[#23142e] to-[#1f1229] p-8 text-[#fff8eb] shadow-[0_24px_60px_-18px_rgba(10,4,16,0.65)] sm:p-11">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#ff175c]/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 h-64 w-64 rounded-full bg-[#7b33ff]/25 blur-3xl" />
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#f0d473]/30 bg-[#f0d473]/10 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#f0d473]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Safety Guidelines · 18+ Community
            </div>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-5xl">
              Your safety is <em className="not-italic text-[#f0d473]">our priority.</em>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#dcd1e6] sm:text-base">
              {ENTITY_NAME} combines cutting-edge moderation technology with dedicated trust and safety teams to protect users across {APP_NAME}. Our safety infrastructure, automated filters, and reporting mechanisms operate seamlessly across our entire ecosystem.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SAFETY_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-white/12 bg-white/[0.05] p-6 backdrop-blur-md transition hover:-translate-y-1 hover:border-[#7b33ff]/50 hover:bg-white/[0.08]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${item.accent} text-white shadow-md`}>
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[9px] font-extrabold tracking-[0.1em] text-[#f0d473]">
                    {item.badge}
                  </span>
                </div>
                <h2 className="mt-5 font-display text-lg font-semibold text-[#fff8eb]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#dcd1e6]">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </Reveal>

      <Reveal variant="zoom">
        <div className="rounded-3xl border border-white/15 bg-white/[0.05] p-7 backdrop-blur-xl sm:p-9">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.04em] text-[#fff8eb] sm:text-3xl">
              Verification &amp; Trust Flow
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/child-safety')}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#f0d473] hover:text-[#ff175c]"
            >
              Read Child Safety Policy
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_STEPS.map((step) => (
              <div key={step.num} className="rounded-2xl border border-white/12 bg-[#1f1229]/70 p-5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff175c] to-[#7b33ff] font-display text-xs font-bold text-white">
                  {step.num}
                </span>
                <h3 className="mt-3 font-display text-sm font-semibold text-[#fff8eb]">
                  {step.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#dcd1e6]">{step.desc}</p>
              </div>
            ))}
          </div>
          <PolicyContactBlock label="Contact Trust & Safety Team" />
        </div>
      </Reveal>

      <Reveal variant="up">
        <div className="rounded-3xl bg-gradient-to-r from-[#7433e9] via-[#9535dc] to-[#ff175c] p-7 text-white shadow-[0_20px_50px_-16px_rgba(116,51,233,0.45)] sm:p-9">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#f0d473]">
                <ClipboardCheck className="h-3.5 w-3.5" />
                Community Guidelines &amp; Audits
              </div>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">
                Random daily call quality &amp; safety checks
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#f5e7fa]">
                To keep {APP_NAME} respectful, safe, and compliant with our community guidelines, our Trust &amp; Safety team randomly reviews and tracks{' '}
                <strong className="font-bold text-[#f0d473]">20 to 30 calls per day</strong> for safety compliance and quality assurance. Any interaction that violates community standards is promptly flagged for moderation action or account review.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
              <div className="rounded-2xl border border-white/20 bg-white/15 px-5 py-4 backdrop-blur-sm">
                <p className="font-display text-2xl font-bold text-[#f0d473]">20–30</p>
                <p className="mt-0.5 text-xs text-white/90">Random calls reviewed daily</p>
              </div>
              <div className="rounded-2xl border border-white/20 bg-white/15 px-5 py-4 backdrop-blur-sm">
                <p className="font-display text-sm font-bold text-white">Safety-Only Review</p>
                <p className="mt-0.5 text-xs text-white/85">Strict confidentiality &amp; compliance</p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </article>
  </PolicyLayout>
);
