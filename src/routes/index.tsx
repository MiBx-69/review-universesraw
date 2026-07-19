import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useRef, useState } from "react";
import { trackFacebookEvent } from "../lib/facebook-pixel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Universes Bangladesh | Premium Men's Fashion Reviews & VIP Updates" },
      {
        name: "description",
        content:
          "Share a Universes review and get VIP updates from a premium men's fashion brand in Bangladesh. Discover new arrivals, imported menswear, shoes, and exclusive drops.",
      },
      {
        property: "og:title",
        content: "Universes Bangladesh | Premium Men's Fashion Reviews & VIP Updates",
      },
      {
        property: "og:description",
        content:
          "Share a Universes review and get VIP updates from a premium men's fashion brand in Bangladesh. Discover new arrivals, imported menswear, shoes, and exclusive drops.",
      },
      { property: "og:url", content: "https://express-universes.lovable.app/" },
      { property: "og:type", content: "website" },
      {
        property: "og:image",
        content:
          "https://reviewuniverses.lovable.app/__l5e/assets-v1/55136936-2fcc-4758-9792-a7bc80ddd1a3/universes-logo.jpg",
      },
      { property: "og:image:alt", content: "Universes — Your Lifestyle & Your Rules" },
      { property: "og:image:width", content: "1080" },
      { property: "og:image:height", content: "1080" },
      {
        name: "twitter:image",
        content:
          "https://reviewuniverses.lovable.app/__l5e/assets-v1/55136936-2fcc-4758-9792-a7bc80ddd1a3/universes-logo.jpg",
      },
      { name: "twitter:image:alt", content: "Universes — Your Lifestyle & Your Rules" },
      {
        name: "twitter:title",
        content: "Universes Bangladesh | Premium Men's Fashion Reviews & VIP Updates",
      },
      {
        name: "twitter:description",
        content:
          "Share a Universes review and get VIP updates from a premium men's fashion brand in Bangladesh. Discover new arrivals, imported menswear, shoes, and exclusive drops.",
      },
    ],
    links: [{ rel: "canonical", href: "https://express-universes.lovable.app/" }],
  }),
  component: ReviewHub,
});

const GOOGLE_REVIEW_URL = "https://g.page/r/CbUQrqKEoiOaEAE/review";
const FACEBOOK_REVIEW_URL =
  "http://facebook.com/universesofficial/reviews/?id=100092076956229&sk=reviews";
const WHATSAPP_VIP_URL = "https://whatsapp.com/channel/0029VbBtSxG3WHTQEWeNoO2c";
const WHATSAPP_SUPPORT_URL =
  "https://wa.me/8801805205867?text=Hi%20Universes%2C%20I%20need%20help%20with%20an%20order.";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.5c-.24 1.4-1.68 4.1-5.5 4.1-3.3 0-6-2.7-6-6.2S8.7 5.8 12 5.8c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.3 14.6 2.3 12 2.3 6.7 2.3 2.4 6.6 2.4 12S6.7 21.7 12 21.7c6.9 0 9.5-4.8 9.5-8.7 0-.6-.05-1.1-.13-1.6H12z"
      />
      <path
        fill="#4285F4"
        d="M21.37 11.4H12v3.9h5.4c-.23 1.4-1.62 4.1-5.4 4.1v.01c3.2 0 5.9-1.05 7.85-2.85 1.85-1.7 2.92-4.2 2.92-7.1 0-.6-.06-1.1-.14-1.6z"
      />
      <path
        fill="#FBBC05"
        d="M5.5 14.3l-.6.5-2.2 1.7C4 19.3 7.7 21.7 12 21.7c2.6 0 4.8-.9 6.4-2.4l-3-2.4c-.8.6-1.9 1-3.4 1-2.6 0-4.8-1.75-5.5-4.1z"
      />
      <path
        fill="#34A853"
        d="M2.7 7.8C2 9 1.6 10.4 1.6 12s.4 3 1.1 4.2l3.4-2.6c-.2-.55-.3-1.15-.3-1.6s.1-1.05.3-1.6L2.7 7.8z"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        fill="#1877F2"
        d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.5-3.9 3.78-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12z"
      />
    </svg>
  );
}

function InstagramGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.2c0-.87.28-1.46 1.53-1.46H16.4V5.1c-.27-.04-1.2-.12-2.28-.12-2.26 0-3.8 1.38-3.8 3.9V11H8v3h2.32v7h3.18z" />
    </svg>
  );
}

function GlobeGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.94 11.94 0 0 0 12.04 0C5.46 0 .11 5.35.11 11.94c0 2.1.55 4.15 1.6 5.95L0 24l6.29-1.65a11.9 11.9 0 0 0 5.74 1.46h.01c6.58 0 11.94-5.35 11.94-11.94 0-3.18-1.24-6.16-3.46-8.39ZM12.04 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.73.98 1-3.63-.23-.37a9.88 9.88 0 1 1 8.36 4.61Zm5.41-7.39c-.3-.15-1.77-.88-2.05-.98-.28-.1-.48-.15-.69.15-.2.3-.79.98-.96 1.18-.18.2-.36.22-.66.08-1.78-.89-2.95-1.59-4.13-3.61-.31-.53.31-.49.89-1.64.1-.2.05-.38-.03-.53-.08-.15-.69-1.65-.94-2.26-.25-.6-.5-.52-.69-.53h-.59c-.2 0-.53.08-.81.38-.28.3-1.07 1.05-1.07 2.56s1.1 2.97 1.25 3.18c.15.2 2.16 3.3 5.23 4.63.73.32 1.3.51 1.75.65.74.23 1.41.2 1.95.12.59-.09 1.77-.73 2.02-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.36Z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M12 2l2.9 6.9L22 10l-5.5 4.8L18.2 22 12 18.3 5.8 22l1.7-7.2L2 10l7.1-1.1L12 2z" />
    </svg>
  );
}

type Ripple = { id: number; x: number; y: number; size: number };

function RippleButton({
  href,
  className,
  ariaLabel,
  onLaunch,
  children,
}: {
  href: string;
  className: string;
  ariaLabel: string;
  onLaunch: (label: string) => void;
  children: React.ReactNode;
}) {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const ref = useRef<HTMLAnchorElement>(null);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      const el = ref.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 1.2;
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        const id = Date.now();
        setRipples((r) => [...r, { id, x, y, size }]);
        setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 700);
      }
      onLaunch(ariaLabel);
    },
    [ariaLabel, onLaunch],
  );

  return (
    <a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={className}
      onClick={handleClick}
    >
      {children}
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full bg-white/30"
          style={{
            left: r.x,
            top: r.y,
            width: r.size,
            height: r.size,
            animation: "ripple 0.65s ease-out forwards",
          }}
        />
      ))}
    </a>
  );
}

function ReviewHub() {
  const [toast, setToast] = useState<string | null>(null);
  const [confetti, setConfetti] = useState<
    { id: number; left: number; delay: number; color: string }[]
  >([]);

  const launchConfetti = useCallback(() => {
    const colors = ["#C1121F", "#FFFFFF", "#FFC24C", "#C1121F"];
    const pieces = Array.from({ length: 28 }).map((_, i) => ({
      id: Date.now() + i,
      left: Math.random() * 100,
      delay: Math.random() * 0.25,
      color: colors[i % colors.length],
    }));
    setConfetti(pieces);
    setTimeout(() => setConfetti([]), 1600);
  }, []);

  const onLaunch = useCallback(
    (label: string) => {
      const destination = label.includes("Google")
        ? "Google"
        : label.includes("WhatsApp")
          ? "WhatsApp"
          : "Facebook";

      const eventName = destination === "WhatsApp" ? "Contact" : "Lead";
      trackFacebookEvent(eventName, {
        content_name: label,
        content_category: destination === "WhatsApp" ? "Contact" : "Review",
        destination,
      });

      setToast(`Thanks! Opening ${destination}…`);
      launchConfetti();
      setTimeout(() => setToast(null), 2200);
    },
    [launchConfetti],
  );

  return (
    <>
      <style>{`
        @keyframes ripple { to { transform: scale(2.4); opacity: 0; } }
        @keyframes confetti-fall {
          0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; }
          100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
        }
      `}</style>

      <main
        id="main"
        className="relative flex min-h-dvh flex-col items-center justify-center px-5 pb-8 pt-44 sm:pb-12 sm:pt-48"
      >
        <header className="absolute inset-x-0 top-5 z-10 flex justify-center px-5 sm:top-7">
          <a
            href="https://universesraw.com"
            className="site-brand"
            aria-label="Visit Universes RAW"
          >
            <img
              src="/logo.jpg"
              alt="Universes RAW — Your Lifestyle & Your Rules"
              width={420}
              height={168}
              className="h-full w-full object-cover object-[center_56%]"
              fetchPriority="high"
              decoding="async"
            />
          </a>
        </header>

        {/* Confetti */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
          {confetti.map((c) => (
            <span
              key={c.id}
              className="absolute top-0 h-2.5 w-1.5 rounded-sm"
              style={{
                left: `${c.left}%`,
                background: c.color,
                animation: `confetti-fall 1.4s ${c.delay}s cubic-bezier(.2,.6,.4,1) forwards`,
              }}
            />
          ))}
        </div>

        {/* Toast */}
        <div
          role="status"
          aria-live="polite"
          className={`pointer-events-none fixed left-1/2 top-6 z-50 -translate-x-1/2 rounded-full border border-white/10 bg-card/90 px-5 py-2.5 text-sm font-medium text-foreground backdrop-blur transition-all duration-300 ${
            toast ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-3"
          }`}
        >
          {toast ?? ""}
        </div>

        <a
          href={WHATSAPP_SUPPORT_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Universes customer support on WhatsApp"
          className="whatsapp-widget"
        >
          <span className="whatsapp-widget-label" aria-hidden="true">
            Chat with us
          </span>
          <span className="whatsapp-widget-icon">
            <WhatsAppIcon />
          </span>
        </a>

        <section
          aria-labelledby="page-title"
          className="animate-fade-up mx-auto flex w-full max-w-md flex-col items-center text-center"
        >
          {/* Trust pill */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            <span className="flex items-center gap-0.5 text-primary">
              <StarIcon />
              <StarIcon />
              <StarIcon />
              <StarIcon />
              <StarIcon />
            </span>
            <span>Verified Reviews</span>
          </div>

          <h1 id="page-title" className="text-4xl leading-[0.95] sm:text-5xl">
            Share Your <span className="text-primary">Experience</span>
          </h1>

          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">
            Your feedback means everything to us. Choose your preferred platform below and leave a
            quick review to help us improve and inspire future customers.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex w-full flex-col gap-3.5">
            <RippleButton
              href={GOOGLE_REVIEW_URL}
              ariaLabel="Write a Google Review for Universes"
              className="btn-review btn-review-primary"
              onLaunch={onLaunch}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white">
                <GoogleIcon />
              </span>
              <span>Write a Google Review</span>
            </RippleButton>

            <RippleButton
              href={FACEBOOK_REVIEW_URL}
              ariaLabel="Leave a Facebook Review for Universes"
              className="btn-review btn-review-outline"
              onLaunch={onLaunch}
            >
              <FacebookIcon />
              <span>Leave a Facebook Review</span>
            </RippleButton>
          </div>

          <aside className="vip-cta mt-7 w-full text-left" aria-labelledby="vip-title">
            <div className="flex items-start gap-3.5">
              <span className="vip-icon" aria-hidden="true">
                <WhatsAppIcon />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#78e89a]">
                  Members only
                </p>
                <h2 id="vip-title" className="mt-1 text-2xl leading-none">
                  Join the VIP Channel
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Get VIP news, new arrivals, exclusive drops, and updates first on WhatsApp.
                </p>
                <RippleButton
                  href={WHATSAPP_VIP_URL}
                  ariaLabel="Join the Universes WhatsApp VIP channel"
                  className="btn-vip mt-4"
                  onLaunch={onLaunch}
                >
                  <WhatsAppIcon />
                  <span>Get VIP updates on WhatsApp</span>
                </RippleButton>
              </div>
            </div>
          </aside>

          {/* Divider */}
          <div className="mt-8 flex w-full items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            <span className="h-px flex-1 bg-white/10" />
            Follow Universes
            <span className="h-px flex-1 bg-white/10" />
          </div>

          {/* Social */}
          <nav
            aria-label="Universes social links"
            className="mt-5 flex items-center justify-center gap-4"
          >
            <a
              href="https://facebook.com/universesofficial"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Universes on Facebook"
              className="social-chip"
            >
              <FacebookGlyph />
            </a>
            <a
              href="https://instagram.com/universesraw"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Universes on Instagram"
              className="social-chip"
            >
              <InstagramGlyph />
            </a>
            <a
              href="https://universesraw.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit universesraw.com"
              className="social-chip"
            >
              <GlobeGlyph />
            </a>
          </nav>

          <p className="mt-8 text-[11px] uppercase tracking-[0.28em] text-muted-foreground/70">
            © {new Date().getFullYear()} Universes · Your Lifestyle & Your Rules
          </p>
        </section>
      </main>
    </>
  );
}
