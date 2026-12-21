import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

interface HeaderProps {
  pathname: string;
  onNavigate: (path: string) => void;
  onScrollToSection: (id: string) => void;
}

const SECTION_IDS = ['modes', 'friendship', 'about', 'faq'] as const;

export const Header: React.FC<HeaderProps> = ({ pathname, onNavigate, onScrollToSection }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection(null);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.4 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onScroll = () => {
      if (window.scrollY < 260) setActiveSection(null);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [pathname]);

  const handleAnchor = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    if (pathname !== '/') {
      onNavigate('/');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    onScrollToSection(id);
  };

  const navItems = [
    {
      num: '01',
      label: 'Modes',
      onClick: (e: React.MouseEvent) => handleAnchor(e, 'modes'),
      href: '#modes',
      active: pathname === '/' && activeSection === 'modes',
    },
    {
      num: '02',
      label: 'Friends',
      onClick: (e: React.MouseEvent) => handleAnchor(e, 'friendship'),
      href: '#friendship',
      active: pathname === '/' && activeSection === 'friendship',
    },
    {
      num: '03',
      label: 'About',
      onClick: (e: React.MouseEvent) => handleAnchor(e, 'about'),
      href: '#about',
      active: pathname === '/' && activeSection === 'about',
    },
    {
      num: '04',
      label: 'FAQ',
      onClick: (e: React.MouseEvent) => handleAnchor(e, 'faq'),
      href: '#faq',
      active: pathname === '/' && activeSection === 'faq',
    },
    {
      num: '05',
      label: 'Safety',
      onClick: (e: React.MouseEvent) => {
        e.preventDefault();
        setMenuOpen(false);
        onNavigate('/safety');
      },
      href: '/safety',
      active: pathname === '/safety',
    },
  ];

  return (
    <>
      {/* Floating Transparent Logo — Top Left */}
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          setMenuOpen(false);
          onNavigate('/');
        }}
        aria-label="SolTalk home"
        className="fixed left-4 top-4 z-40 inline-flex items-center transition hover:scale-[1.04] sm:left-6 sm:top-5"
      >
        <img
          src="/assets/soltalk-logo.png"
          alt="SolTalk"
          className="h-11 w-auto object-contain drop-shadow-[0_8px_22px_rgba(10,4,18,0.45)] sm:h-14"
        />
      </a>

      {/* Desktop Right-Edge Editorial Vertical Index Rail (Video Plum + Logo Pink & Violet) */}
      <nav
        aria-label="Main navigation"
        className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-0.5 rounded-l-2xl border-y border-l border-[#7b33ff]/35 bg-[#1f1229]/85 py-3 pl-1.5 pr-1 shadow-[-10px_18px_40px_rgba(123,51,255,0.22)] backdrop-blur-xl md:flex"
      >
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={item.onClick}
            className={`group relative flex flex-col items-center gap-1.5 rounded-l-xl px-2.5 py-3 transition-all duration-200 ${
              item.active
                ? 'bg-gradient-to-b from-[#ff175c]/90 to-[#7b33ff]/90 text-white shadow-[0_6px_18px_rgba(255,23,92,0.35)]'
                : 'text-[#dcd1e6] hover:bg-[#7b33ff]/15 hover:text-[#f0d473]'
            }`}
          >
            <span
              className={`font-display text-[9px] font-bold tracking-[0.04em] ${
                item.active ? 'text-[#f0d473]' : 'text-[#ff175c] group-hover:text-[#f0d473]'
              }`}
            >
              {item.num}
            </span>
            <span
              style={{ writingMode: 'vertical-rl' }}
              className="rotate-180 font-display text-[10px] font-bold uppercase tracking-[0.18em]"
            >
              {item.label}
            </span>
            {item.active && (
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#f0d473] shadow-[0_0_8px_#f0d473]"
              />
            )}
          </a>
        ))}

        <div aria-hidden="true" className="my-2 h-px w-5 bg-gradient-to-r from-[#ff175c]/60 to-[#7b33ff]/60" />

        <a
          href="#modes"
          onClick={(e) => handleAnchor(e, 'modes')}
          aria-label="Say hello"
          title="Say hello"
          className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#ff175c] to-[#7b33ff] text-white shadow-[0_8px_22px_rgba(255,23,92,0.42)] transition hover:scale-110 hover:rotate-12"
        >
          <ArrowUpRight size={16} strokeWidth={2.4} />
        </a>
      </nav>

      {/* Mobile Floating Menu Button — Top Right */}
      <button
        type="button"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
        className="fixed right-4 top-4 z-40 grid h-11 w-11 place-items-center rounded-2xl border border-[#251b38]/15 bg-white/95 text-[#251b38] shadow-[0_10px_25px_rgba(18,12,29,0.2)] backdrop-blur-md transition md:hidden"
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile Slide-Out Right Menu */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="fixed right-0 top-[72px] z-40 flex w-[196px] animate-pop-in flex-col gap-1 overflow-hidden rounded-l-2xl border-y border-l border-[#251b38]/10 bg-white/95 p-2.5 shadow-[-12px_18px_40px_rgba(37,27,56,0.2)] backdrop-blur-xl md:hidden"
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={item.onClick}
              className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.12em] transition ${
                item.active
                  ? 'bg-[#251b38] text-[#f4d568]'
                  : 'text-[#251b38] hover:bg-[#f4f0fb] hover:text-[#f40870]'
              }`}
            >
              <span>{item.label}</span>
              <span className="text-[10px] opacity-60">{item.num}</span>
            </a>
          ))}
          <a
            href="#modes"
            onClick={(e) => handleAnchor(e, 'modes')}
            className="mt-1 flex items-center justify-between rounded-xl bg-gradient-to-r from-[#f40870] to-[#7736f4] px-3.5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.1em] text-white"
          >
            <span>Say hello</span>
            <ArrowUpRight size={15} />
          </a>
        </nav>
      )}
    </>
  );
};
