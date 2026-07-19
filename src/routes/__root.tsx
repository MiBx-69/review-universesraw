import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { Analytics } from "@vercel/analytics/next";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";import { META_PIXEL_ID } from "../lib/facebook-pixel";
function NotFoundComponent() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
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
      { name: "theme-color", content: "#000000" },
      { name: "author", content: "Universes" },
      { property: "og:site_name", content: "Universes" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_BD" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@universesofficial" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { title: "Universes Bangladesh | Premium Men's Fashion & Customer Reviews" },
      {
        property: "og:title",
        content: "Universes Bangladesh | Premium Men's Fashion & Customer Reviews",
      },
      {
        name: "twitter:title",
        content: "Universes Bangladesh | Premium Men's Fashion & Customer Reviews",
      },
      {
        name: "description",
        content:
          "Share your Universes review and discover premium men's fashion in Bangladesh. Follow new arrivals, exclusive drops, and VIP updates from Universes RAW.",
      },
      {
        name: "keywords",
        content:
          "premium menswear Bangladesh, men's fashion Dhaka, Universes RAW, imported clothing Bangladesh, men's shoes Bangladesh, VIP fashion updates",
      },
      {
        property: "og:description",
        content:
          "Share your Universes review and discover premium men's fashion in Bangladesh. Follow new arrivals, exclusive drops, and VIP updates from Universes RAW.",
      },
      {
        name: "twitter:description",
        content:
          "Share your Universes review and discover premium men's fashion in Bangladesh. Follow new arrivals, exclusive drops, and VIP updates from Universes RAW.",
      },
      {
        property: "og:image",
        content:
          "https://reviewuniverses.lovable.app/__l5e/assets-v1/55136936-2fcc-4758-9792-a7bc80ddd1a3/universes-logo.jpg",
      },
      { property: "og:image:width", content: "1080" },
      { property: "og:image:height", content: "1080" },
      { property: "og:image:alt", content: "Universes — Your Lifestyle & Your Rules" },
      {
        name: "twitter:image",
        content:
          "https://reviewuniverses.lovable.app/__l5e/assets-v1/55136936-2fcc-4758-9792-a7bc80ddd1a3/universes-logo.jpg",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      {
        rel: "icon",
        type: "image/jpeg",
        href: "/__l5e/assets-v1/55136936-2fcc-4758-9792-a7bc80ddd1a3/universes-logo.jpg",
      },
      {
        rel: "apple-touch-icon",
        href: "/__l5e/assets-v1/55136936-2fcc-4758-9792-a7bc80ddd1a3/universes-logo.jpg",
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700&display=swap",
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
              name: "Universes",
              url: "https://universesraw.com",
              slogan: "Your Lifestyle & Your Rules",
              sameAs: [
                "https://facebook.com/universesofficial",
                "https://instagram.com/universesraw",
                "https://whatsapp.com/channel/0029VbBtSxG3WHTQEWeNoO2c",
              ],
            },
            {
              "@type": "WebSite",
              "@id": "https://universesraw.com/#website",
              url: "https://universesraw.com",
              name: "Universes",
              publisher: { "@id": "https://universesraw.com/#organization" },
              potentialAction: {
                "@type": "SearchAction",
                target: "https://universesraw.com/?q={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            },
            {
              "@type": "ClothingStore",
              name: "Universes",
              image: "https://universesraw.com/og-image.jpg",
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
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Outlet />
    </QueryClientProvider>
  );
}
