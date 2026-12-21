import React from 'react';
import {
  ArrowRight,
  Ban,
  BookOpen,
  Flag,
  Scale,
  ScanEye,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import {
  APP_NAME,
  ENTITY_NAME,
  PolicyContactBlock,
  PolicyLayout,
} from '../components/PolicyLayout';

interface ChildSafetyPageProps {
  onNavigate: (path: string) => void;
}

const PILLARS = [
  { icon: Ban, title: 'Zero Tolerance Policy', desc: `We enforce an absolute zero-tolerance policy against child sexual abuse material (CSAM), grooming, sexual exploitation, or endangerment of minors across ${APP_NAME} and all related systems.`, accent: 'from-[#ff175c] to-[#d962a8]' },
  { icon: UserCheck, title: 'Strict 18+ Age Restriction', desc: 'All our applications are strictly reserved for adults aged 18 and older. Any user discovered to be underage will have their account immediately terminated across our entire network.', accent: 'from-[#f0d473] to-[#ff175c]' },
  { icon: ScanEye, title: 'Proactive Content Monitoring', desc: 'We utilize automated content moderation, AI keyword scanning, and image hashing alongside dedicated human reviewers to detect and intercept inappropriate interactions.', accent: 'from-[#7b33ff] to-[#4f46e5]' },
  { icon: Scale, title: 'Law Enforcement Cooperation', desc: 'We promptly report confirmed or suspected child exploitation material or illegal conduct involving minors to relevant national and international law enforcement bodies.', accent: 'from-[#2b8a8f] to-[#7b33ff]' },
  { icon: Flag, title: 'Immediate Reporting Channels', desc: 'Users and visitors can report suspicious accounts, solicitation, or harmful behavior at any time. Reports are prioritized for instant escalation and review.', accent: 'from-[#ff175c] to-[#7b33ff]' },
  { icon: BookOpen, title: 'Support & Educational Resources', desc: 'We provide clear safety guidelines, advisory tips on recognizing exploitation, and links to global protective organizations to keep our community safe.', accent: 'from-[#7b33ff] to-[#ff175c]' },
];

export const ChildSafetyPage: React.FC<ChildSafetyPageProps> = ({ onNavigate }) => (
  <PolicyLayout currentRoute="/child-safety" onNavigate={onNavigate}>
    <article className="mt-8 space-y-10">
      <Reveal variant="up">
        <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#3b1c47] via-[#23142e] to-[#1f1229] p-8 text-[#fff8eb] shadow-[0_24px_60px_-18px_rgba(10,4,16,0.65)] sm:p-11">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#ff175c]/25 blur-3xl" />
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#ff175c]/40 bg-[#ff175c]/15 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#ff9bb8]">
              <ShieldAlert className="h-3.5 w-3.5" />
              Strict 18+ Enforcement
            </div>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-5xl">
              Child Safety <em className="not-italic text-[#f0d473]">Policy.</em>
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#dcd1e6] sm:text-base">
              {ENTITY_NAME} maintains an uncompromising commitment to child protection across {APP_NAME} and all related audio and video calling services.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-white/12 bg-white/[0.05] p-6 backdrop-blur-md transition hover:-translate-y-1 hover:border-[#7b33ff]/50"
              >
                <span className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${item.accent} text-white shadow-md`}>
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <h2 className="mt-5 font-display text-lg font-semibold text-[#fff8eb]">{item.title}</h2>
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
              Our Commitments &amp; Actions
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/safety')}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#f0d473] hover:text-[#ff175c]"
            >
              Read Safety Guidelines
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#dcd1e6]">
            <div className="rounded-2xl border border-white/12 bg-[#1f1229]/70 p-5">
              <h3 className="font-display text-base font-semibold text-[#fff8eb]">1. Age Verification &amp; Account Access</h3>
              <p className="mt-1.5">
                Users must be at least 18 years old to access or create an account on {APP_NAME}. We employ profile checks, phone-based verification, and behavioral analysis to prevent minors from entering or using our calling and communication services.
              </p>
            </div>
            <div className="rounded-2xl border border-white/12 bg-[#1f1229]/70 p-5">
              <h3 className="font-display text-base font-semibold text-[#fff8eb]">2. Zero Tolerance for CSAM / CSAE</h3>
              <p className="mt-1.5">
                The production, dissemination, solicitation, or facilitation of Child Sexual Abuse Material (CSAM) or Child Sexual Exploitation and Abuse (CSAE) is strictly prohibited across all text, audio, and video channels. Any related content is purged immediately, accounts are permanently banned, and offending details are forwarded to statutory law enforcement authorities.
              </p>
            </div>
            <div className="rounded-2xl border border-white/12 bg-[#1f1229]/70 p-5">
              <h3 className="font-display text-base font-semibold text-[#fff8eb]">3. How to Report Violations &amp; Contact Us</h3>
              <p className="mt-1.5">
                If you encounter any behavior, profile, or message that violates child protection guidelines within {APP_NAME} or our website, report it through the in-app reporting button or contact our Trust &amp; Safety team directly:
              </p>
            </div>
          </div>
          <PolicyContactBlock label="Trust & Safety Contact" />
        </div>
      </Reveal>
    </article>
  </PolicyLayout>
);
