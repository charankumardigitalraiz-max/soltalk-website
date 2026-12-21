import React, { useEffect, useRef, useState } from 'react';

type RevealVariant = 'up' | 'left' | 'right' | 'zoom';

interface RevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  once?: boolean;
}

const HIDDEN_FROM_BELOW: Record<RevealVariant, string> = {
  up: 'opacity-0 translate-y-10 scale-[0.985]',
  left: 'opacity-0 -translate-x-10 scale-[0.985]',
  right: 'opacity-0 translate-x-10 scale-[0.985]',
  zoom: 'opacity-0 scale-[0.94] translate-y-4',
};

const HIDDEN_FROM_ABOVE: Record<RevealVariant, string> = {
  up: 'opacity-0 -translate-y-10 scale-[0.985]',
  left: 'opacity-0 -translate-x-10 scale-[0.985]',
  right: 'opacity-0 translate-x-10 scale-[0.985]',
  zoom: 'opacity-0 scale-[0.94] -translate-y-4',
};

export const Reveal: React.FC<RevealProps> = ({
  children,
  variant = 'up',
  delay = 0,
  className = '',
  once = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [exitDirection, setExitDirection] = useState<'below' | 'above'>('below');

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (
            !once &&
            (entry.boundingClientRect.top > window.innerHeight + 40 ||
              entry.boundingClientRect.bottom < -40)
          ) {
            setExitDirection(entry.boundingClientRect.bottom < -40 ? 'above' : 'below');
            setVisible(false);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -28px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once]);

  const hiddenClasses =
    exitDirection === 'above' ? HIDDEN_FROM_ABOVE[variant] : HIDDEN_FROM_BELOW[variant];

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
      className={`transform-gpu will-change-transform transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible ? 'translate-x-0 translate-y-0 scale-100 opacity-100' : hiddenClasses
      } ${className}`}
    >
      {children}
    </div>
  );
};
