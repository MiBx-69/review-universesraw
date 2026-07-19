export const META_PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID ?? "2206094513297594";

export function trackFacebookEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const fbq = (window as any).fbq;
  if (typeof fbq !== "function") return;
  fbq("track", eventName, params ?? {});
}

export function trackFacebookPageView() {
  if (typeof window === "undefined") return;
  const fbq = (window as any).fbq;
  if (typeof fbq !== "function") return;
  fbq("track", "PageView", { path: window.location.pathname });
}
