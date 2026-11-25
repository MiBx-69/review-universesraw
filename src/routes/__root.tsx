import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { Analytics } from "@vercel/analytics/react";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { META_PIXEL_ID } from "../lib/facebook-pixel";

function NotFoundComponent() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-6xl text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-medium text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-[#a90f1b]"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error instanceof Error ? error : new Error(String(error)), {
      boundary: "tanstack_root_error_component",
    });
  }, [error]);

  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-medium tracking-tight text-foreground">
          This page did not load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. Try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-[#a90f1b]"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-secondary px-4 text-sm font-medium text-foreground transition-colors hover:bg-[#2a2a2e]"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#121213" },
      { name: "color-scheme", content: "dark" },
      { name: "author", content: "Universes RAW" },
      { property: "og:site_name", content: "Universes RAW" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_BD" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@universesraw" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Universes RAW | Customer Reviews & VIP Channel — Dhaka" },
      {
        property: "og:title",
        content: "Universes RAW | Customer Reviews & VIP Channel — Dhaka",
      },
      {
        name: "twitter:title",
        content: "Universes RAW | Customer Reviews & VIP Channel — Dhaka",
      },
      {
        name: "description",
        content:
          "Leave a verified review for Universes RAW on Google, Judge.me, or Facebook. Join our WhatsApp VIP channel for imported menswear and footwear drops in Bangladesh.",
      },
      {
        name: "keywords",
        content:
          "Universes RAW reviews, Universes Bangladesh, premium menswear Dhaka, imported men's clothing Bangladesh, men's shoes Dhaka, Judge.me Universes, Uttara menswear",
      },
      {
        property: "og:description",
        content:
          "Leave a verified review for Universes RAW on Google, Judge.me, or Facebook. Join our WhatsApp VIP channel for imported menswear and footwear drops in Bangladesh.",
      },
      {
        name: "twitter:description",
        content:
          "Leave a verified review for Universes RAW on Google, Judge.me, or Facebook. Join our WhatsApp VIP channel for imported menswear and footwear drops in Bangladesh.",
      },
      {
        property: "og:image",
        content: "https://review.universesraw.com/og-image.jpg",
      },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1080" },
      { property: "og:image:height", content: "1080" },
      { property: "og:image:alt", content: "Universes RAW — Your Lifestyle & Your Rules" },
      {
        name: "twitter:image",
        content: "https://review.universesraw.com/og-image.jpg",
      },
      { name: "twitter:image:alt", content: "Universes RAW — Your Lifestyle & Your Rules" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/logo.jpg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400&display=swap",
      },
    ],
    scripts: [
      {
        children: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js'); fbq('init','${META_PIXEL_ID}'); fbq('track','PageView');`,
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://universesraw.com/#organization",
              name: "Universes RAW",
              alternateName: "Universes",
              url: "https://universesraw.com",
              logo: "https://review.universesraw.com/logo.jpg",
              slogan: "Your Lifestyle & Your Rules",
              sameAs: [
                "https://www.facebook.com/universesofficial",
                "https://instagram.com/universesraw",
                "https://whatsapp.com/channel/0029VbBtSxG3WHTQEWeNoO2c",
                "https://g.page/r/CeITWm24ecqOEAE/review",
                "https://judge.me/product_reviews/522aa40b-da4c-48d3-9900-f80e42ddad3c/new?store-review-only=true&source=shareable-link",
              ],
            },
            {
              "@type": "WebSite",
              "@id": "https://universesraw.com/#website",
              url: "https://universesraw.com",
              name: "Universes RAW",
              publisher: { "@id": "https://universesraw.com/#organization" },
              potentialAction: {
                "@type": "SearchAction",
                target: "https://universesraw.com/?q={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            },
            {
              "@type": "WebPage",
              "@id": "https://review.universesraw.com/#webpage",
              url: "https://review.universesraw.com/",
              name: "Universes RAW | Customer Reviews & VIP Channel",
              description:
                "Official review hub for Universes RAW customers in Bangladesh across Google, Judge.me, and Facebook.",
              isPartOf: { "@id": "https://universesraw.com/#website" },
              about: { "@id": "https://universesraw.com/#organization" },
              inLanguage: "en-BD",
            },
            {
              "@type": "ClothingStore",
              "@id": "https://universesraw.com/#store",
              name: "Universes RAW",
              image: "https://review.universesraw.com/og-image.jpg",
              url: "https://universesraw.com",
              description:
                "Premium imported men's clothing, footwear, and fashion accessories in Bangladesh.",
              email: "info@universesraw.com",
              telephone: "+8801805205867",
              address: {
                "@type": "PostalAddress",
                streetAddress: "House 9, Sonargaon Janapath, Uttara Sector 13",
                addressLocality: "Dhaka",
                postalCode: "1230",
                addressCountry: "BD",
              },
              areaServed: { "@type": "Country", name: "Bangladesh" },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+8801805205867",
                contactType: "customer service",
                availableLanguage: ["English", "Bengali"],
              },
              priceRange: "$$$",
            },
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>
        {children}
        <Analytics />
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Outlet />
    </QueryClientProvider>
  );
}
