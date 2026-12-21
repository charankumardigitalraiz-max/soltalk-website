import Lenis from 'lenis';
import { useEffect, useRef, useState } from 'react';
import { FloatingQrButton } from './components/FloatingQrButton';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ScrollProgress } from './components/ScrollProgress';
import { ChildSafetyPage } from './pages/ChildSafetyPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { SafetyPage } from './pages/SafetyPage';
import { TermsPage } from './pages/TermsPage';

export function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.15,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path: string) => {
    if (path !== window.location.pathname) {
      window.history.pushState({}, '', path);
    }
    setPathname(path);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 0.9 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -16, duration: 1.05 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderPage = () => {
    switch (pathname) {
      case '/safety':
        return <SafetyPage onNavigate={navigate} />;
      case '/child-safety':
        return <ChildSafetyPage onNavigate={navigate} />;
      case '/privacy-policy':
        return <PrivacyPolicyPage onNavigate={navigate} />;
      case '/terms-and-conditions':
        return <TermsPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} onScrollToSection={scrollToSection} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#1f1229] text-[#fff8eb]">
      <ScrollProgress />
      <Header pathname={pathname} onNavigate={navigate} onScrollToSection={scrollToSection} />
      <div key={pathname} className="flex-1 animate-page-in">
        {renderPage()}
      </div>
      <Footer onNavigate={navigate} onScrollToSection={scrollToSection} />
      <FloatingQrButton />
    </div>
  );
}

export default App;
