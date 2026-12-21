import React, { useEffect, useState } from 'react';
import { QrCode, Smartphone, X } from 'lucide-react';

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.soltalk.app';
const QR_IMAGE_URL = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=6&color=1f1229&bgcolor=ffffff&data=${encodeURIComponent(
  PLAY_STORE_URL
)}`;

export const FloatingQrButton: React.FC = () => {
  const [open, setOpen] = useState<boolean>(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center">
      {/* Default-Open Compact QR Card (No Backdrop) */}
      {open && (
        <div
          role="dialog"
          aria-label="Scan QR to download SolTalk Android app"
          className="pointer-events-auto relative w-[236px] animate-pop-in rounded-[26px] border border-[#7b33ff]/35 bg-[#23142e]/95 p-4 text-center text-[#fff8eb] shadow-[0_22px_55px_-12px_rgba(10,4,16,0.65)] backdrop-blur-xl"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close QR popup"
            className="absolute right-2.5 top-2.5 grid h-7 w-7 place-items-center rounded-full bg-white/10 text-[#fff8eb] transition hover:bg-[#ff175c] hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#f0d473]/30 bg-[#f0d473]/10 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#f0d473]">
            <Smartphone className="h-3 w-3 text-[#ff175c]" />
            Get SolTalk App
          </div>

          <div className="mx-auto mt-3 w-[132px] overflow-hidden rounded-2xl border border-white/20 bg-white p-1.5 shadow-inner">
            <img
              src={QR_IMAGE_URL}
              alt="Scan to open SolTalk on Google Play"
              width={120}
              height={120}
              className="mx-auto h-[120px] w-[120px] rounded-xl object-contain"
            />
          </div>

          <p className="mt-2.5 font-display text-xs font-bold text-[#fff8eb]">
            Scan to download
          </p>
          <p className="mt-0.5 text-[10px] font-medium text-[#dcd1e6]">
            Android app · Audio &amp; HD video · 18+
          </p>
        </div>
      )}

      {/* Center-Bottom Floating Apple Siri-Style Animated Round Orb */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open app download QR code"
          title="Scan QR for SolTalk App"
          className="pointer-events-auto group relative grid h-16 w-16 animate-siri-pulse place-items-center overflow-hidden rounded-full bg-[#1f1229] p-[3px] transition duration-300 hover:scale-110 active:scale-95"
        >
          <span
            aria-hidden="true"
            className="absolute inset-[-35%] animate-siri-spin rounded-full bg-[conic-gradient(from_0deg,#ff175c,#7b33ff,#f0d473,#00f2ea,#ff175c)] opacity-95 blur-[3px]"
          />
          <span
            aria-hidden="true"
            className="absolute inset-[-25%] animate-siri-spin-rev rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(123,51,255,0.95),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(255,23,92,0.95),transparent_55%),radial-gradient(circle_at_70%_25%,rgba(240,212,115,0.85),transparent_50%)] mix-blend-screen blur-[4px]"
          />
          <span className="relative z-10 grid h-full w-full place-items-center rounded-full border border-white/45 bg-[radial-gradient(circle_at_32%_28%,rgba(255,255,255,0.45),rgba(31,18,41,0.45)_62%,rgba(16,8,24,0.75)_100%)] text-white shadow-[inset_0_2px_10px_rgba(255,255,255,0.45)] backdrop-blur-sm">
            <QrCode className="h-6 w-6 drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] transition group-hover:scale-110" />
          </span>
        </button>
      )}
    </div>
  );
};
