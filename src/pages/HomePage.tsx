import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  ChevronDown,
  Headphones,
  Heart,
  LockKeyhole,
  MessageCircle,
  Sparkles,
  Video,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onScrollToSection: (id: string) => void;
}

type Mode = 'message' | 'audio' | 'video';

const MODES: {
  id: Mode;
  name: string;
  cue: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  icon: typeof MessageCircle;
}[] = [
    {
      id: 'message',
      name: 'Message',
      cue: 'THE LITTLE CHECK-IN',
      title: 'A few words can close the distance.',
      description:
        'Send the quick hello, the tiny update, or the thought you know your friend will get.',
      image: '/images/Gemini_Generated_Gif_9e502523edb290e9.gif',
      alt: 'Smiling friend in lilac tee sending friendly private messages.',
      icon: MessageCircle,
    },
    {
      id: 'audio',
      name: 'Audio',
      cue: 'THE STORY IN YOUR VOICE',
      title: 'Some laughs just sound better.',
      description: 'Hear the whole story in a familiar voice—pauses, happy tangents, and all.',
      image: '/images/Gemini_Generated_Gif_fea678e5434a65c4.gif',
      alt: 'Smiling friend with glasses talking on a warm audio call.',
      icon: Headphones,
    },
    {
      id: 'video',
      name: 'Video',
      cue: 'THE FACE-TO-FACE MOMENT',
      title: 'A smile can say the rest.',
      description:
        'Wave hello, share the view, and catch all the little expressions that make it feel like you.',
      image: '/images/Gemini_Generated_Gif_98415e45edd88221.gif',
      alt: 'Cheerful friend with curly hair and glasses on a video conversation.',
      icon: Video,
    },
  ];

const FAQS = [
  {
    q: 'What is SolTalk?',
    a: 'SolTalk is a mobile-first social conversation app for private messaging and real-time audio and video calls designed to keep friends close.',
  },
  {
    q: 'Can I message or call someone here?',
    a: 'Audio and video calling are available exclusively inside the SolTalk mobile app (18+). This website introduces the platform, features, and safety standards.',
  },
  {
    q: 'What does private mean for SolTalk?',
    a: 'Private messaging, encrypted signaling, and granular privacy controls are core to the platform. You can read full details in our Privacy Policy.',
  },
  {
    q: 'Where can I read safety and child protection policies?',
    a: 'Visit our Safety Guidelines, Child Safety Policy, Privacy Policy, and Terms & Conditions linked in the navigation rail and footer of this site.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onScrollToSection }) => {
  const [activeMode, setActiveMode] = useState<Mode>('message');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );
  const [videoReady, setVideoReady] = useState<boolean>(false);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const selectedMode = MODES.find((m) => m.id === activeMode) ?? MODES[0];

  const heroVideoSrc = isDesktop
    ? '/gemini_generated_video_af0d2d61.mp4'
    : '/gemini_generated_video_15821844.mp4';

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const handleChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    setVideoReady(false);
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const tryPlay = () => {
      const promise = video.play();
      if (promise !== undefined) {
        promise.catch(() => {
          // Ignore autoplay restriction errors; user interaction will start playback
        });
      }
    };

    if (video.readyState >= 2) {
      setVideoReady(true);
      tryPlay();
    } else {
      video.addEventListener('canplay', tryPlay, { once: true });
    }

    // Pause hero video when scrolled out of view so below-the-fold GIFs stay smooth
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!video) return;
        if (entry.isIntersecting) {
          tryPlay();
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(video);

    return () => {
      video.removeEventListener('canplay', tryPlay);
      observer.disconnect();
    };
  }, [heroVideoSrc]);

  return (
    <main id="main-content" className="bg-[#1f1229] text-[#fff8eb]">
      {/* Full-Screen Hero Video — mounts only the active video to prevent Chrome first-load lag */}
      <section
        aria-label="SolTalk animated hero showcase"
        className="relative h-[100dvh] w-full overflow-hidden bg-[radial-gradient(ellipse_75%_55%_at_50%_20%,rgba(123,51,255,0.22),transparent_65%),radial-gradient(ellipse_65%_50%_at_50%_85%,rgba(255,23,92,0.16),transparent_65%),#1f1229]"
      >
        <video
          key={heroVideoSrc}
          ref={heroVideoRef}
          src={heroVideoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          onCanPlay={() => {
            setVideoReady(true);
            heroVideoRef.current?.play().catch(() => {});
          }}
          className={`h-full w-full transform-gpu object-cover object-center transition-opacity duration-300 [backface-visibility:hidden] ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-5 z-10 flex justify-center">
          <a
            href="#modes"
            onClick={(e) => {
              e.preventDefault();
              onScrollToSection('modes');
            }}
            aria-label="Scroll to conversation modes"
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#1f1229]/75 px-4 py-2 text-[11px] font-extrabold tracking-[0.06em] text-[#fff8eb] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[#f0d473]/60 hover:bg-[#3b1c47]"
          >
            <span>Explore SolTalk</span>
            <ArrowDown size={14} className="text-[#f0d473]" />
          </a>
        </div>
      </section>

      {/* 01 / Pick a Hello — Interactive Modes Stage */}
      <Reveal>
        <section
          id="modes"
          aria-labelledby="modes-heading"
          className="relative flex items-center overflow-hidden bg-[radial-gradient(ellipse_55%_50%_at_18%_25%,rgba(255,23,92,0.16),transparent_65%),radial-gradient(ellipse_55%_55%_at_82%_75%,rgba(123,51,255,0.22),transparent_68%),#1f1229] px-5 py-16 sm:px-9 sm:py-20 lg:py-18"
        >
          <div className="relative z-10 mx-auto w-[min(1190px,100%)]">
            <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#ff175c]/20 to-[#7b33ff]/20 px-3 py-1 text-[10px] font-extrabold tracking-[0.15em] text-[#ff8cb1] ring-1 ring-[#ff175c]/30">
                  01 / PICK A HELLO
                </span>
                <h2
                  id="modes-heading"
                  className="mt-2 font-display text-[clamp(36px,4.6vw,60px)] font-medium leading-[0.97] tracking-[-0.065em] text-[#fff8eb]"
                >
                  One crew.{' '}
                  <em className="not-italic text-[#f0d473]">Three ways to say hey.</em>
                </h2>
              </div>
              {/* <p className="max-w-[320px] text-xs leading-[1.65] text-[#dcd1e6] sm:text-sm">
                Choose a moment. The friends, artwork, and little story change with it.
              </p> */}
            </div>

            <div
              role="group"
              aria-label="Choose a conversation mode"
              className="mb-4 grid grid-cols-3 gap-2 sm:flex sm:gap-2.5"
            >
              {MODES.map(({ id, name, icon: Icon }, index) => {
                const active = activeMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveMode(id)}
                    className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border px-3 text-xs font-extrabold transition hover:-translate-y-0.5 sm:px-5 ${active
                      ? 'border-[#f0d473] bg-[#f0d473] text-[#1f1229]'
                      : 'border-white/20 bg-white/[0.05] text-[#dcd1e6] hover:border-[#d962a8]'
                      }`}
                  >
                    <span
                      className={`hidden text-[9px] tracking-[0.08em] sm:inline ${active ? 'text-[#3b1c47]' : 'text-[#d962a8]'
                        }`}
                    >
                      0{index + 1}
                    </span>
                    <Icon size={16} className={active ? 'text-[#1f1229]' : 'text-[#f0d473]'} />
                    <span>{name}</span>
                    {active && <ArrowUpRight size={14} className="hidden text-[#1f1229] sm:inline" />}
                  </button>
                );
              })}
            </div>

            <div
              aria-live="polite"
              className="mt-8 grid items-center gap-8 md:grid-cols-[1.2fr_0.8fr] lg:gap-14"
            >
              <figure key={selectedMode.id} className="relative m-0 animate-slide-in">
                <div className="relative overflow-hidden">
                  <img
                    src={selectedMode.image}
                    alt={selectedMode.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/9] w-full object-cover object-center mix-blend-lighten brightness-105 contrast-105 [mask-image:radial-gradient(ellipse_76%_78%_at_50%_52%,black_52%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_76%_78%_at_50%_52%,black_52%,transparent_100%)]"
                  />
                  <figcaption className="mt-2 flex items-center justify-center gap-4 text-[9px] font-extrabold uppercase tracking-[0.14em] text-[#fff8eb]/80">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#f0d473]" />
                      {selectedMode.name} Mode
                    </span>
                    <span className="text-[#f0d473]">
                      0{MODES.findIndex((m) => m.id === selectedMode.id) + 1} / 03
                    </span>
                  </figcaption>
                </div>
              </figure>

              <div className="flex flex-col items-start">
                <span className="inline-flex items-center gap-2.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#f0d473]">
                  <span className="inline-block h-[2px] w-7 bg-gradient-to-r from-[#ff175c] to-[#7b33ff]" />
                  {selectedMode.cue}
                </span>
                <h3 className="mb-4 mt-4 font-display text-[clamp(30px,3.8vw,50px)] font-medium leading-[1.03] tracking-[-0.06em] text-[#fff8eb]">
                  {selectedMode.title}
                </h3>
                <p className="max-w-[440px] text-[15px] leading-[1.75] text-[#dcd1e6]">
                  {selectedMode.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2.5 text-[11px] font-semibold">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-[#f0d473]">
                    <Sparkles size={13} />
                    Mobile App Exclusive
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-[#ff9bb8]">
                    <Heart size={12} fill="currentColor" />
                    18+ Verified
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 02 / The Friend Part */}
      <Reveal variant="zoom">
        <section
          id="friendship"
          aria-labelledby="friendship-heading"
          className="relative flex items-center overflow-hidden border-t border-white/10 bg-[radial-gradient(ellipse_55%_65%_at_78%_38%,rgba(123,51,255,0.28),transparent_65%),radial-gradient(ellipse_48%_58%_at_18%_65%,rgba(255,23,92,0.22),transparent_65%),#23142e] text-[#fff8eb]"
        >
          <div className="relative mx-auto grid w-[min(1220px,calc(100%-40px))] items-center gap-12 py-16 sm:w-[min(1220px,calc(100%-72px))] sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2.5 text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#ff8cb1]">
                <span className="inline-block h-[2px] w-7 bg-gradient-to-r from-[#ff175c] to-[#7b33ff]" />
                02 / The Friend Part
              </span>
              <h2
                id="friendship-heading"
                className="mt-3 font-display text-[clamp(44px,5.6vw,74px)] font-medium leading-[0.98] tracking-[-0.07em] text-[#fff8eb]"
              >
                Girls and boys.
                <br />
                Friends in <em className="not-italic text-[#f0d473]">every flavor.</em>
              </h2>
              <p className="mt-5 max-w-[480px] text-[15px] leading-[1.8] text-[#dcd1e6]">
                Big talkers, quiet check-ins, the friend who sends the meme, and the one who calls for the whole story. Different people, different ways of showing up—same good friendship.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {['THE QUICK CHECK-IN', 'THE LONG STORY', 'THE LAUGH THAT CARRIES ON'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#f0d473]/30 bg-white/[0.06] px-3.5 py-2 text-[9px] font-bold tracking-[0.1em] text-[#f0d473]"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Flex side-by-side duo — background blended seamlessly out */}
            <div className="flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-0 lg:col-span-7">
              {/* <figure className="m-0 flex w-full flex-1 flex-col items-center">
                <img
                  src="/images/Gemini_Generated_Gif_c7ad77bf2a9435cc.gif"
                  alt="Smiling friend with headphones giving a peace sign on a SolTalk video call"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-center mix-blend-lighten brightness-105 contrast-105 [mask-image:radial-gradient(ellipse_74%_78%_at_50%_52%,black_52%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_74%_78%_at_50%_52%,black_52%,transparent_100%)]"
                />
                <figcaption className="mt-1 inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#f0d473]">
                  <Video size={12} className="text-[#ff175c]" />
                  Live Video · Boy
                </figcaption>
              </figure> */}

              <figure className="m-0 flex w-full flex-1 flex-col items-center sm:-ml-6">
                <img
                  src="/images/Gemini_Generated_Gif_be51ab71b85ea70c.gif"
                  alt="Smiling girl waving during a glowing SolTalk video call"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-center mix-blend-lighten brightness-105 contrast-105 [mask-image:radial-gradient(ellipse_74%_78%_at_50%_52%,black_52%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_74%_78%_at_50%_52%,black_52%,transparent_100%)]"
                />
                <figcaption className="mt-1 inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#f0d473]">
                  <Video size={12} className="text-[#7b33ff]" />
                  Live Video · Girl
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 03 / Before You Explore — Open Editorial Split (No Card Box) */}
      <Reveal>
        <section
          id="about"
          aria-labelledby="truth-heading"
          className="relative flex items-center overflow-hidden border-t border-white/10 bg-[radial-gradient(ellipse_55%_60%_at_18%_35%,rgba(255,23,92,0.16),transparent_65%),radial-gradient(ellipse_55%_60%_at_82%_70%,rgba(123,51,255,0.2),transparent_68%),#1f1229] px-5 py-16 sm:px-9 sm:py-20 lg:py-16"
        >
          <div className="relative z-10 mx-auto grid w-[min(1190px,100%)] items-center gap-12 md:grid-cols-[0.58fr_1.42fr] lg:gap-20">
            {/* Left Floating Seal */}
            <div className="flex flex-col items-center">
              <div className="relative flex h-[196px] w-[196px] -rotate-[6deg] flex-col items-center justify-center gap-2.5 rounded-full border-[10px] border-[#f0d473] bg-gradient-to-br from-[#3b1c47] via-[#23142e] to-[#1f1229] text-center text-[#fff8eb] shadow-[0_0_0_18px_rgba(240,212,115,0.06),0_0_70px_rgba(255,23,92,0.22)] sm:h-[228px] sm:w-[228px]">
                <LockKeyhole size={32} className="text-[#f0d473]" />
                <span className="font-display text-base font-bold leading-[1.08] tracking-[0.06em] sm:text-lg">
                  SAFE &amp;
                  <br />
                  18+ ONLY
                </span>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#f0d473]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#ff175c]" />
                20–30 Calls Audited Daily
              </span>
            </div>

            {/* Right Open Editorial Lines */}
            <div>
              <span className="inline-flex items-center gap-2.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#ff8cb1]">
                <span className="inline-block h-[2px] w-7 bg-gradient-to-r from-[#ff175c] to-[#7b33ff]" />
                03 / Before You Explore
              </span>
              <h2
                id="truth-heading"
                className="mt-4 font-display text-[clamp(40px,5.6vw,70px)] font-medium leading-[0.98] tracking-[-0.065em] text-[#fff8eb]"
              >
                A bright idea.
                <br />
                <em className="not-italic text-[#f0d473]">Clear about what it is.</em>
              </h2>
              <p className="mt-5 max-w-[620px] text-[15px] leading-[1.75] text-[#dcd1e6]">
                SolTalk is designed for real-time audio, HD video calling, and private messaging inside the mobile app with strict community standards and transparent safety checks.
              </p>

              <ul className="mt-8 max-w-[660px] border-t border-white/15">
                {[
                  { num: '01', text: 'Audio and HD video calls happen exclusively inside the SolTalk mobile app.' },
                  { num: '02', text: 'Random daily call quality & safety reviews (20–30 calls/day) uphold community standards.' },
                  { num: '03', text: 'Strict 18+ age verification and zero-tolerance child safety enforcement.' },
                ].map((item) => (
                  <li
                    key={item.num}
                    className="flex items-baseline gap-5 border-b border-white/15 py-4 text-[14px] leading-relaxed text-[#f0e9f6]"
                  >
                    <span className="font-display text-xs font-extrabold tracking-[0.08em] text-[#f0d473]">
                      {item.num}
                    </span>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onNavigate('/safety')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#f0d473] px-6 py-3 text-xs font-extrabold text-[#1f1229] shadow-[0_10px_28px_rgba(240,212,115,0.25)] transition hover:-translate-y-0.5 hover:bg-[#ffe07e]"
                >
                  Explore Safety Guidelines
                  <ArrowUpRight size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/child-safety')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#dcd1e6] underline decoration-[#ff175c]/60 underline-offset-4 transition hover:text-[#f0d473]"
                >
                  Read Child Safety Policy
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Live Vibes — Seamless Blended Showcase with Unique Characters */}
      <Reveal variant="zoom">
        <section
          aria-labelledby="vibes-heading"
          className="relative overflow-hidden border-t border-white/10 bg-[radial-gradient(ellipse_55%_60%_at_75%_25%,rgba(123,51,255,0.22),transparent_65%),radial-gradient(ellipse_50%_60%_at_20%_80%,rgba(255,23,92,0.16),transparent_65%),#23142e] px-5 py-16 sm:px-9 sm:py-20 lg:py-24"
        >
          <div className="mx-auto w-[min(1190px,100%)]">
            <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center gap-2.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#f0d473]">
                  <span className="inline-block h-[2px] w-7 bg-gradient-to-r from-[#ff175c] to-[#7b33ff]" />
                  Real Moments, Zero Pressure
                </span>
                <h2
                  id="vibes-heading"
                  className="mt-3 font-display text-[clamp(36px,4.8vw,62px)] font-medium leading-[1.0] tracking-[-0.06em] text-[#fff8eb]"
                >
                  Say it softly.{' '}
                  <em className="not-italic text-[#ff8cb1]">Or laugh out loud.</em>
                </h2>
              </div>
              {/* <p className="max-w-[360px] text-sm leading-relaxed text-[#dcd1e6]">
                Every friend has a favorite way to connect—from quick late-night texts to spontaneous voice catch-ups.
              </p> */}
            </div>

            <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-14">
              <div>
                <img
                  src="/images/Gemini_Generated_Gif_43006451c9d9e48f.gif"
                  alt="Smiling friend sending warm emoji messages on SolTalk"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover object-center mix-blend-lighten brightness-105 contrast-105 [mask-image:radial-gradient(ellipse_76%_78%_at_50%_52%,black_52%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_76%_78%_at_50%_52%,black_52%,transparent_100%)]"
                />
                <div className="mt-3 flex items-baseline gap-4 px-2">
                  <span className="font-display text-xs font-extrabold text-[#ff8cb1]">01</span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#fff8eb]">
                      Warm private messaging
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#dcd1e6]">
                      Drop a quick hello, share your mood, and build real warmth before you ever tap call.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <img
                  src="/images/Gemini_Generated_Gif_24d2983c0b774b27.gif"
                  alt="Smiling woman laughing on a crystal-clear SolTalk audio call"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover object-center mix-blend-lighten brightness-105 contrast-105 [mask-image:radial-gradient(ellipse_76%_78%_at_50%_52%,black_52%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_76%_78%_at_50%_52%,black_52%,transparent_100%)]"
                />
                <div className="mt-3 flex items-baseline gap-4 px-2">
                  <span className="font-display text-xs font-extrabold text-[#f0d473]">02</span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#fff8eb]">
                      Natural voice conversations
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#dcd1e6]">
                      Skip the typing fatigue and hear the real energy in your friend&apos;s voice anytime.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Open Trust & Community Metrics Strip */}
      <Reveal>
        <section
          aria-label="SolTalk safety and platform highlights"
          className="border-y border-white/10 bg-[#1a0f24] px-5 py-12 sm:px-9 sm:py-14"
        >
          <div className="mx-auto grid w-[min(1190px,100%)] grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { stat: '20–30', label: 'Random calls audited daily', accent: 'text-[#f0d473]' },
              { stat: '18+', label: 'Verified adult community', accent: 'text-[#ff8cb1]' },
              { stat: '24/7', label: 'Safety & report escalation', accent: 'text-[#c4a1ff]' },
              { stat: 'App Only', label: 'HD video & audio calls', accent: 'text-[#fff8eb]' },
            ].map((item) => (
              <div key={item.label} className="border-l border-white/15 pl-5">
                <p className={`font-display text-3xl font-semibold tracking-[-0.04em] sm:text-4xl ${item.accent}`}>
                  {item.stat}
                </p>
                <p className="mt-1.5 text-xs font-medium text-[#cbbbd8]">{item.label}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* 04 / Good To Know — Velvet-Plum FAQ */}
      <Reveal>
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="relative flex items-center overflow-hidden border-t border-white/10 bg-[radial-gradient(ellipse_55%_60%_at_82%_18%,rgba(123,51,255,0.24),transparent_65%),radial-gradient(ellipse_50%_60%_at_14%_85%,rgba(255,23,92,0.18),transparent_65%),#23142e] px-5 py-16 sm:px-9 sm:py-20 lg:py-24"
        >
          <div className="relative z-10 mx-auto grid w-[min(1160px,100%)] items-center gap-10 md:grid-cols-[0.76fr_1.24fr] md:gap-12">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff175c] to-[#7b33ff] px-3.5 py-1 text-[10px] font-extrabold tracking-[0.15em] text-white shadow-[0_6px_18px_rgba(255,23,92,0.3)]">
                04 / GOOD TO KNOW
              </span>
              <h2
                id="faq-heading"
                className="mt-4 font-display text-[clamp(42px,5.2vw,68px)] font-semibold leading-[0.98] tracking-[-0.06em] text-[#fff8eb]"
              >
                Questions,
                <br />
                <em className="not-italic text-[#f0d473]">answered.</em>
              </h2>
              <p className="mt-4 max-w-[340px] text-sm leading-[1.7] text-[#dcd1e6]">
                Clear, honest answers about how SolTalk works and keeps every conversation safe and respectful.
              </p>

              <div className="mt-7 max-w-[330px] rounded-3xl border border-white/15 bg-white/[0.06] p-5 text-[#fff8eb] backdrop-blur-md">
                <p className="font-display text-sm font-semibold text-[#f0d473]">
                  Need safety or policy details?
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#dcd1e6]">
                  18+ verified community with 20–30 random call safety audits every day.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/safety')}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#f0d473] px-4 py-2 text-[11px] font-extrabold text-[#1f1229] transition hover:bg-[#ffe07e]"
                >
                  Read Safety Guidelines
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </div>

            <div className="space-y-3.5">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`overflow-hidden rounded-2xl border backdrop-blur-md transition-all duration-200 ${isOpen
                      ? 'border-[#f0d473]/50 border-l-4 border-l-[#f0d473] bg-white/[0.11] shadow-[0_18px_40px_-16px_rgba(10,4,16,0.5)]'
                      : 'border-white/12 bg-white/[0.05] hover:-translate-y-0.5 hover:border-white/25'
                      }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex min-h-[70px] w-full items-center gap-4 px-5 py-4 text-left sm:px-6"
                    >
                      <span
                        className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl font-display text-xs font-bold transition ${isOpen
                          ? 'bg-gradient-to-br from-[#d962a8] to-[#f0d473] text-[#1f1229]'
                          : 'bg-white/10 text-[#f0d473]'
                          }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="flex-1 font-display text-[15px] font-semibold text-[#fff8eb] sm:text-base">
                        {item.q}
                      </span>
                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition ${isOpen
                          ? 'bg-[#f0d473] text-[#1f1229]'
                          : 'bg-white/10 text-[#f0d473]'
                          }`}
                      >
                        <ChevronDown
                          size={17}
                          className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                        />
                      </span>
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-[620px] pb-5 pl-[72px] pr-6 text-sm leading-[1.75] text-[#dcd1e6] sm:pl-[76px]">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Closing CTA Banner — Violet-to-Magenta Gradient */}
      {/* <Reveal variant="zoom">
        <div className="bg-[#1f1229] px-5 pb-14 pt-16 sm:px-9">
          <section
            aria-labelledby="closing-heading"
            className="relative mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-8 overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#7433e9] via-[#9535dc] to-[#f40870] px-8 py-12 text-white shadow-[0_24px_60px_-20px_rgba(116,51,233,0.45)] sm:px-12 sm:py-14 md:flex-row md:items-center"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-15 [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"
            />

            <div className="relative z-10 max-w-[560px]">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-[10px] font-extrabold tracking-[0.14em] text-[#f0d473]">
                <Sparkles size={12} />
                SOLTALK · KEEP FRIENDS CLOSE
              </span>
              <h2
                id="closing-heading"
                className="mt-4 font-display text-[clamp(34px,4.8vw,58px)] font-semibold leading-[1.0] tracking-[-0.06em] text-white"
              >
                Keep your people{' '}
                <em className="not-italic text-[#f0d473]">a little closer.</em>
              </h2>
              <p className="mt-3 max-w-[440px] text-sm leading-[1.7] text-[#f5e7fa] sm:text-[15px]">
                Private messages, crystal-clear audio, and HD video inside one warm mobile app.
              </p>
            </div>

            <div className="relative z-10 flex shrink-0 flex-col items-start gap-3 sm:flex-row sm:items-center">
              <a
                href="#modes"
                onClick={(e) => {
                  e.preventDefault();
                  onScrollToSection('modes');
                }}
                className="inline-flex min-h-[50px] items-center gap-2.5 rounded-full bg-[#fff8eb] px-6 text-[13px] font-extrabold text-[#1f1229] shadow-lg transition hover:-translate-y-0.5 hover:bg-white"
              >
                Explore Modes
                <ArrowUpRight size={17} className="text-[#f40870]" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/safety')}
                className="inline-flex min-h-[50px] items-center gap-2 rounded-full border border-white/30 bg-white/15 px-5 text-[13px] font-bold text-white backdrop-blur-sm transition hover:bg-white/25"
              >
                Safety Info
              </button>
            </div>
          </section>
        </div>
      </Reveal> */}
    </main>
  );
};
