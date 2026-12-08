import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Globe } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { trackFacebookEvent } from "../lib/facebook-pixel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Universes RAW | Customer Reviews & VIP Channel — Dhaka" },
      {
        name: "description",
        content:
          "Leave a verified review for Universes RAW on Google, Judge.me, or Facebook. Join our WhatsApp VIP channel for imported menswear and footwear drops in Bangladesh.",
      },
      {
        property: "og:title",
        content: "Universes RAW | Customer Reviews & VIP Channel — Dhaka",
      },
      {
        property: "og:description",
        content:
          "Leave a verified review for Universes RAW on Google, Judge.me, or Facebook. Join our WhatsApp VIP channel for imported menswear and footwear drops in Bangladesh.",
      },
      { property: "og:url", content: "https://review.universesraw.com/" },
      { property: "og:type", content: "website" },
      {
        property: "og:image",
        content: "https://review.universesraw.com/og-image.jpg",
      },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:alt", content: "Universes RAW — Your Lifestyle & Your Rules" },
      { property: "og:image:width", content: "1080" },
      { property: "og:image:height", content: "1080" },
      {
        name: "twitter:image",
        content: "https://review.universesraw.com/og-image.jpg",
      },
      { name: "twitter:image:alt", content: "Universes RAW — Your Lifestyle & Your Rules" },
      {
        name: "twitter:title",
        content: "Universes RAW | Customer Reviews & VIP Channel — Dhaka",
      },
      {
        name: "twitter:description",
        content:
          "Leave a verified review for Universes RAW on Google, Judge.me, or Facebook. Join our WhatsApp VIP channel for imported menswear and footwear drops in Bangladesh.",
      },
    ],
    links: [{ rel: "canonical", href: "https://review.universesraw.com/" }],
  }),
  component: ReviewHub,
});

const STORE_URL = "https://universesraw.com";
const GOOGLE_REVIEW_URL = "https://g.page/r/CeITWm24ecqOEAE/review";
const FACEBOOK_REVIEW_DESKTOP_URL =
  "https://www.facebook.com/universesofficial/reviews/?id=100092076956229&sk=reviews";
const FACEBOOK_REVIEW_MOBILE_URL = "https://fb.com/universesofficial";
const FACEBOOK_GROUP_URL = "https://www.facebook.com/groups/640375913406782";
const JUDGEME_REVIEW_URL =
  "https://judge.me/product_reviews/522aa40b-da4c-48d3-9900-f80e42ddad3c/new?store-review-only=true&source=shareable-link";
const WHATSAPP_VIP_URL = "https://whatsapp.com/channel/0029VbBtSxG3WHTQEWeNoO2c";
const WHATSAPP_SUPPORT_URL =
  "https://wa.me/8801805205867?text=Hi%20Universes%2C%20I%20need%20help%20with%20an%20order.";

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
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

function JudgeMeHorizontalLogo() {
  return (
    <svg viewBox="0 0 212 40" width="138" height="26" fill="none" aria-hidden="true">
      <path
        d="M2.28052 0C1.02102 0 0 1.02102 0 2.28052V37.7197C0 38.9792 1.02102 40.0003 2.28052 40.0003H37.7195C38.979 40.0003 40 38.9792 40 37.7197V22.737C40 22.016 39.1212 21.663 38.6224 22.1835L30.7227 30.427C27.3473 33.9494 23.8239 35.7008 20.1527 35.6813C16.5104 35.6908 13.0514 34.0577 9.77561 30.7819C6.29694 27.3032 4.46423 23.5287 4.27748 19.4583C4.13077 15.6998 5.59785 12.0762 8.67872 8.58742C9.069 8.14546 9.73953 8.1396 10.1561 8.55615L17.0924 15.4925C17.5054 15.9055 17.5097 16.5772 17.149 17.0381C15.4726 19.1801 15.4091 21.0258 16.9587 22.5753C18.5241 24.1407 20.2712 23.917 22.2 21.9043L39.7776 3.56156C39.9203 3.41263 40 3.21433 40 3.00805V2.28052C40 1.02102 38.979 0 37.7195 0H2.28052Z"
        fill="#3EB2A2"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M94.5328 11.1732C93.8397 12.581 93.4931 14.2163 93.4931 16.0789C93.4931 17.9416 93.8397 19.5877 94.5328 21.0172C95.2475 22.4251 96.2114 23.5188 97.4243 24.2986C98.6372 25.0566 99.9909 25.4357 101.485 25.4357C102.763 25.4357 103.879 25.1758 104.832 24.6559C105.483 24.3088 106.032 23.8844 106.48 23.3827C106.668 23.1727 107.073 23.2974 107.073 23.579V24.8981C107.073 25.0515 107.198 25.1758 107.351 25.1758H112.351C112.505 25.1758 112.629 25.0515 112.629 24.8981V1.41179C112.629 1.25846 112.505 1.13416 112.351 1.13416H107.351C107.198 1.13416 107.073 1.25846 107.073 1.4118V8.63174C107.073 8.90644 106.692 9.03151 106.504 8.83112C106.02 8.31443 105.43 7.8822 104.734 7.53442C103.76 7.03626 102.677 6.78718 101.485 6.78718C99.9909 6.78718 98.6372 7.16622 97.4243 7.92429C96.2114 8.68235 95.2475 9.76531 94.5328 11.1732ZM105.904 12.8301C106.684 13.6315 107.073 14.7252 107.073 16.1114C107.073 17.4976 106.684 18.5914 105.904 19.3928C105.146 20.1942 104.214 20.5949 103.11 20.5949C102.005 20.5949 101.063 20.1942 100.283 19.3928C99.5252 18.5697 99.1462 17.4651 99.1462 16.0789C99.1462 14.6928 99.5252 13.6098 100.283 12.8301C101.063 12.0287 102.005 11.628 103.11 11.628C104.214 11.628 105.146 12.0287 105.904 12.8301Z"
        fill="#3EB2A2"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M121.91 6.78721C123.188 6.78721 124.303 7.04712 125.256 7.56694C125.909 7.91529 126.46 8.3366 126.909 8.83085C127.098 9.03809 127.498 8.91277 127.498 8.63282V7.32476C127.498 7.17143 127.622 7.04712 127.776 7.04712H132.776C132.929 7.04712 133.054 7.17143 133.054 7.32476V25.1433C133.054 26.8111 132.718 28.3164 132.046 29.6592C131.397 31.0238 130.389 32.1067 129.025 32.9081C127.682 33.7095 126.004 34.1102 123.989 34.1102C121.303 34.1102 119.127 33.4712 117.459 32.1933C115.871 30.9972 114.931 29.3887 114.639 27.3678C114.615 27.2041 114.745 27.0601 114.91 27.0601H119.874C120.001 27.0601 120.111 27.1474 120.151 27.2682C120.351 27.8625 120.742 28.3346 121.325 28.6846C121.975 29.0961 122.776 29.3019 123.729 29.3019C124.877 29.3019 125.787 28.9661 126.458 28.2947C127.151 27.6449 127.498 26.5945 127.498 25.1433V23.5243C127.498 23.247 127.11 23.1235 126.925 23.33C126.465 23.8431 125.909 24.2851 125.256 24.656C124.303 25.1758 123.188 25.4357 121.91 25.4357C120.415 25.4357 119.062 25.0567 117.849 24.2986C116.636 23.5189 115.672 22.4251 114.957 21.0173C114.264 19.5877 113.918 17.9417 113.918 16.079C113.918 14.2163 114.264 12.581 114.957 11.1732C115.672 9.76534 116.636 8.68239 117.849 7.92432C119.062 7.16625 120.415 6.78721 121.91 6.78721ZM127.498 16.1115C127.498 14.7253 127.108 13.6315 126.328 12.8301C125.57 12.0287 124.639 11.628 123.534 11.628C122.43 11.628 121.488 12.0287 120.708 12.8301C119.95 13.6098 119.571 14.6928 119.571 16.079C119.571 17.4652 119.95 18.5698 120.708 19.3928C121.488 20.1942 122.43 20.5949 123.534 20.5949C124.639 20.5949 125.57 20.1942 126.328 19.3928C127.108 18.5914 127.498 17.4976 127.498 16.1115Z"
        fill="#3EB2A2"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M152.54 15.8191C152.54 16.2627 152.516 16.7222 152.469 17.1975C152.455 17.3378 152.336 17.4435 152.195 17.4435H140.169C140.008 17.4435 139.879 17.5814 139.9 17.7418C140.023 18.7239 140.37 19.4908 140.942 20.0426C141.591 20.6274 142.382 20.9198 143.313 20.9198C144.635 20.9198 145.573 20.3881 146.127 19.3248C146.177 19.2289 146.274 19.1654 146.382 19.1654H151.761C151.942 19.1654 152.074 19.3361 152.022 19.5095C151.705 20.564 151.184 21.5214 150.461 22.3818C149.681 23.3348 148.696 24.082 147.504 24.6235C146.313 25.165 144.981 25.4357 143.508 25.4357C141.732 25.4357 140.151 25.0567 138.765 24.2986C137.379 23.5405 136.296 22.4576 135.516 21.0497C134.736 19.6419 134.346 17.9958 134.346 16.1115C134.346 14.2271 134.726 12.581 135.484 11.1732C136.263 9.76534 137.346 8.68239 138.732 7.92432C140.119 7.16625 141.711 6.78721 143.508 6.78721C145.263 6.78721 146.822 7.15542 148.187 7.89183C149.551 8.62824 150.612 9.67871 151.371 11.0432C152.15 12.4078 152.54 13.9997 152.54 15.8191ZM146.577 14.3571C146.73 14.3571 146.856 14.2325 146.845 14.0796C146.787 13.2558 146.465 12.5902 145.88 12.0829C145.23 11.5197 144.418 11.2382 143.443 11.2382C142.512 11.2382 141.721 11.5089 141.072 12.0504C140.512 12.5328 140.142 13.1957 139.96 14.0392C139.924 14.2054 140.055 14.3571 140.225 14.3571H146.577Z"
        fill="#3EB2A2"
      />
      <path
        d="M91.953 7.047C92.1064 7.047 92.2307 7.1713 92.2307 7.32464V24.898C92.2307 25.0514 92.1064 25.1757 91.953 25.1757H86.9528C86.7994 25.1757 86.6751 25.0514 86.6751 24.898V23.5845C86.6751 23.3133 86.3049 23.1876 86.1166 23.3828C85.6352 23.8819 85.0525 24.3062 84.3684 24.6559C83.4154 25.1324 82.3541 25.3706 81.1845 25.3706C79.7983 25.3706 78.5746 25.0674 77.5133 24.4609C76.452 23.8328 75.629 22.934 75.0442 21.7644C74.4594 20.5948 74.167 19.2194 74.167 17.6383V7.32464C74.167 7.1713 74.2913 7.047 74.4446 7.047H79.4124C79.5657 7.047 79.6901 7.1713 79.6901 7.32464V16.8911C79.6901 18.104 80.0041 19.0461 80.6322 19.7176C81.2603 20.389 82.105 20.7247 83.1663 20.7247C84.2493 20.7247 85.1048 20.389 85.7329 19.7176C86.3611 19.0461 86.6751 18.104 86.6751 16.8911V7.32464C86.6751 7.1713 86.7994 7.047 86.9528 7.047H91.953Z"
        fill="#3EB2A2"
      />
      <path
        d="M71.4617 17.8982V2.64629C71.4617 2.49296 71.3374 2.36865 71.184 2.36865H66.1837C66.0304 2.36865 65.9061 2.49296 65.9061 2.64629V17.8982C65.9061 18.7213 65.722 19.3494 65.3538 19.7826C64.9856 20.2158 64.4658 20.4324 63.7943 20.4324C63.0579 20.4324 62.4948 20.1941 62.1049 19.7176C61.7538 19.269 61.5608 18.636 61.5259 17.8185C61.5194 17.6653 61.3958 17.5409 61.2425 17.5409H56.2747C56.1214 17.5409 55.9967 17.6654 56.0001 17.8187C56.052 20.1967 56.7766 22.0425 58.1738 23.3563C59.625 24.7209 61.5526 25.4031 63.9568 25.4031C66.2526 25.4031 68.072 24.7533 69.4149 23.4538C70.7794 22.1542 71.4617 20.3024 71.4617 17.8982Z"
        fill="#3EB2A2"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M211.187 15.9963C211.187 16.44 211.163 16.8995 211.116 17.3747C211.102 17.5151 210.983 17.6208 210.842 17.6208H198.816C198.654 17.6208 198.526 17.7586 198.546 17.9191C198.67 18.9012 199.017 19.6681 199.588 20.2199C200.238 20.8046 201.029 21.097 201.96 21.097C203.282 21.097 204.219 20.5654 204.773 19.5021C204.823 19.4062 204.921 19.3427 205.029 19.3427H210.407C210.588 19.3427 210.721 19.5134 210.669 19.6868C210.351 20.7413 209.831 21.6987 209.108 22.559C208.328 23.512 207.342 24.2593 206.151 24.8008C204.96 25.3422 203.628 25.613 202.155 25.613C200.379 25.613 198.798 25.2339 197.412 24.4759C196.025 23.7178 194.942 22.6348 194.163 21.227C193.383 19.8192 192.993 18.1731 192.993 16.2887C192.993 14.4044 193.372 12.7583 194.13 11.3504C194.91 9.94261 195.993 8.85965 197.379 8.10158C198.765 7.34351 200.357 6.96448 202.155 6.96448C203.909 6.96448 205.469 7.33268 206.833 8.06909C208.198 8.8055 209.259 9.85597 210.017 11.2205C210.797 12.585 211.187 14.177 211.187 15.9963ZM205.224 14.5343C205.377 14.5343 205.503 14.4098 205.492 14.2568C205.434 13.4331 205.112 12.7675 204.527 12.2601C203.877 11.697 203.065 11.4154 202.09 11.4154C201.159 11.4154 200.368 11.6862 199.718 12.2276C199.159 12.7101 198.788 13.373 198.607 14.2164C198.571 14.3826 198.702 14.5343 198.872 14.5343H205.224Z"
        fill="#F3F0EA"
      />
      <path
        d="M184.463 7.02934C186.716 7.02934 188.502 7.7116 189.824 9.07612C191.167 10.4406 191.838 12.3358 191.838 14.7616V25.0753C191.838 25.2286 191.714 25.3529 191.56 25.3529H186.593C186.439 25.3529 186.315 25.2286 186.315 25.0753V15.5089C186.315 14.3393 186.001 13.4404 185.373 12.8123C184.766 12.1625 183.922 11.8377 182.839 11.8377C181.756 11.8377 180.9 12.1625 180.272 12.8123C179.666 13.4404 179.362 14.3393 179.362 15.5089V25.0753C179.362 25.2286 179.238 25.3529 179.085 25.3529H174.117C173.964 25.3529 173.839 25.2286 173.839 25.0753V15.5089C173.839 14.3393 173.525 13.4404 172.897 12.8123C172.291 12.1625 171.446 11.8377 170.363 11.8377C169.28 11.8377 168.424 12.1625 167.796 12.8123C167.19 13.4404 166.887 14.3393 166.887 15.5089V25.0753C166.887 25.2286 166.762 25.3529 166.609 25.3529H161.609C161.455 25.3529 161.331 25.2286 161.331 25.0753V7.50191C161.331 7.34857 161.455 7.22427 161.609 7.22427H166.609C166.762 7.22427 166.887 7.34857 166.887 7.50191V8.65915C166.887 8.92661 167.246 9.05306 167.436 8.86464C167.904 8.40017 168.457 8.01583 169.096 7.7116C170.006 7.25676 171.034 7.02934 172.182 7.02934C173.547 7.02934 174.76 7.32174 175.821 7.90653C176.767 8.4173 177.531 9.11807 178.113 10.0088C178.229 10.1851 178.493 10.192 178.617 10.0217C179.214 9.19975 179.982 8.51636 180.922 7.97151C182.005 7.3434 183.185 7.02934 184.463 7.02934Z"
        fill="#F3F0EA"
      />
      <path
        d="M153.98 24.7683C154.608 25.3314 155.41 25.613 156.384 25.613C157.337 25.613 158.117 25.3314 158.723 24.7683C159.351 24.1835 159.666 23.4687 159.666 22.624C159.666 21.7576 159.351 21.0321 158.723 20.4473C158.117 19.8625 157.337 19.5701 156.384 19.5701C155.41 19.5701 154.608 19.8625 153.98 20.4473C153.374 21.0321 153.07 21.7576 153.07 22.624C153.07 23.4687 153.374 24.1835 153.98 24.7683Z"
        fill="#F3F0EA"
      />
      <path
        d="M209.409 32.127C209.368 31.7387 209.193 31.4365 208.885 31.2201C208.58 31.0038 208.183 30.8956 207.694 30.8956C207.35 30.8956 207.055 30.9475 206.809 31.0512C206.563 31.1549 206.375 31.2957 206.244 31.4735C206.114 31.6513 206.047 31.8543 206.044 32.0825C206.044 32.2722 206.087 32.4367 206.173 32.576C206.262 32.7152 206.382 32.8338 206.533 32.9316C206.684 33.0264 206.852 33.1064 207.036 33.1716C207.219 33.2368 207.405 33.2917 207.591 33.3361L208.445 33.5495C208.789 33.6295 209.119 33.7377 209.436 33.874C209.756 34.0103 210.042 34.1822 210.294 34.3897C210.549 34.5971 210.751 34.8476 210.899 35.1409C211.047 35.4343 211.121 35.7781 211.121 36.1723C211.121 36.7057 210.985 37.1755 210.712 37.5815C210.439 37.9845 210.045 38.3001 209.53 38.5283C209.017 38.7536 208.396 38.8662 207.667 38.8662C206.959 38.8662 206.344 38.7565 205.822 38.5372C205.303 38.3179 204.897 37.9978 204.604 37.577C204.314 37.1562 204.157 36.6435 204.133 36.0389H205.755C205.779 36.356 205.877 36.6198 206.049 36.8302C206.221 37.0406 206.444 37.1977 206.72 37.3014C206.999 37.4051 207.31 37.457 207.654 37.457C208.012 37.457 208.326 37.4036 208.596 37.297C208.869 37.1873 209.082 37.0362 209.236 36.8435C209.39 36.6479 209.469 36.4197 209.472 36.1589C209.469 35.9219 209.399 35.7263 209.263 35.5721C209.126 35.4151 208.935 35.2847 208.689 35.181C208.446 35.0743 208.162 34.9794 207.836 34.8965L206.8 34.6297C206.05 34.4371 205.458 34.1452 205.022 33.754C204.589 33.3598 204.373 32.8368 204.373 32.1848C204.373 31.6484 204.518 31.1786 204.809 30.7756C205.102 30.3725 205.501 30.0599 206.004 29.8376C206.508 29.6124 207.079 29.4998 207.716 29.4998C208.362 29.4998 208.928 29.6124 209.414 29.8376C209.903 30.0599 210.287 30.3696 210.565 30.7667C210.844 31.1608 210.988 31.6143 210.996 32.127H209.409Z"
        fill="#BAB4AA"
      />
      <path
        d="M193.331 38.7283L190.762 29.6241H192.535L194.176 36.3144H194.26L196.012 29.6241H197.625L199.381 36.3189H199.461L201.102 29.6241H202.875L200.306 38.7283H198.679L196.856 32.3403H196.785L194.958 38.7283H193.331Z"
        fill="#BAB4AA"
      />
      <path
        d="M183.311 29.6241V38.7283H189.267V37.3458H184.96V34.8608H188.925V33.4783H184.96V31.0067H189.232V29.6241H183.311Z"
        fill="#BAB4AA"
      />
      <path
        d="M181.029 29.6241V38.7283H179.38V29.6241H181.029Z"
        fill="#BAB4AA"
      />
      <path
        d="M173.405 36.7901L171.036 29.6241H169.227L172.432 38.7283H174.468L177.677 29.6241H175.864L173.499 36.7901H173.405Z"
        fill="#BAB4AA"
      />
      <path
        d="M161.713 38.7283V29.6241H167.634V31.0067H163.362V33.4783H167.327V34.8608H163.362V37.3458H167.67V38.7283H161.713Z"
        fill="#BAB4AA"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M153.07 29.6241V38.7283H154.72V35.3943H156.398L158.187 38.7283H160.027L158.058 35.124C158.117 35.1001 158.175 35.0746 158.231 35.0475C158.712 34.8134 159.075 34.4829 159.321 34.0562C159.569 33.6265 159.694 33.1197 159.694 32.5359C159.694 31.955 159.571 31.4468 159.325 31.0111C159.082 30.5725 158.722 30.2317 158.245 29.9887C157.771 29.7457 157.184 29.6241 156.484 29.6241H153.07ZM154.72 34.0251V31.0022H156.231C156.643 31.0022 156.979 31.063 157.24 31.1845C157.501 31.303 157.695 31.4779 157.822 31.709C157.95 31.9372 158.014 32.2128 158.014 32.5359C158.014 32.8589 157.95 33.1316 157.822 33.3538C157.698 33.5731 157.505 33.7406 157.245 33.8562C156.984 33.9688 156.649 34.0251 156.24 34.0251H154.72Z"
        fill="#BAB4AA"
      />
    </svg>
  );
}

function FacebookBadgeMark() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        fill="#1877F2"
        d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.5-3.9 3.78-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12z"
      />
    </svg>
  );
}

function FacebookMark() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.2c0-.87.28-1.46 1.53-1.46H16.4V5.1c-.27-.04-1.2-.12-2.28-.12-2.26 0-3.8 1.38-3.8 3.9V11H8v3h2.32v7h3.18z" />
    </svg>
  );
}

function FacebookGroupMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="9" cy="8" r="3" />
      <path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" />
      <circle cx="17" cy="9" r="2.3" />
      <path d="M16.5 13.7c2.7.1 4.5 1.9 4.5 4.3" />
    </svg>
  );
}

function InstagramMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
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

function WhatsAppMark() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.94 11.94 0 0 0 12.04 0C5.46 0 .11 5.35.11 11.94c0 2.1.55 4.15 1.6 5.95L0 24l6.29-1.65a11.9 11.9 0 0 0 5.74 1.46h.01c6.58 0 11.94-5.35 11.94-11.94 0-3.18-1.24-6.16-3.46-8.39ZM12.04 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.73.98 1-3.63-.23-.37a9.88 9.88 0 1 1 8.36 4.61Zm5.41-7.39c-.3-.15-1.77-.88-2.05-.98-.28-.1-.48-.15-.69.15-.2.3-.79.98-.96 1.18-.18.2-.36.22-.66.08-1.78-.89-2.95-1.59-4.13-3.61-.31-.53.31-.49.89-1.64.1-.2.05-.38-.03-.53-.08-.15-.69-1.65-.94-2.26-.25-.6-.5-.52-.69-.53h-.59c-.2 0-.53.08-.81.38-.28.3-1.07 1.05-1.07 2.56s1.1 2.97 1.25 3.18c.15.2 2.16 3.3 5.23 4.63.73.32 1.3.51 1.75.65.74.23 1.41.2 1.95.12.59-.09 1.77-.73 2.02-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.36Z" />
    </svg>
  );
}

function isMobileDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  const uaDataMobile = (navigator as Navigator & { userAgentData?: { mobile?: boolean } })
    .userAgentData?.mobile;
  if (uaDataMobile) return true;
  const isMobileUa = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent,
  );
  const isIpadOs = navigator.maxTouchPoints > 1 && /Macintosh/i.test(navigator.userAgent);
  return isMobileUa || isIpadOs;
}

function ReviewHub() {
  const [toast, setToast] = useState<string | null>(null);
  const [facebookReviewUrl, setFacebookReviewUrl] = useState(FACEBOOK_REVIEW_DESKTOP_URL);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (isMobileDevice()) {
      setFacebookReviewUrl(FACEBOOK_REVIEW_MOBILE_URL);
    }
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const onLaunch = useCallback((label: string) => {
    const destination = label.includes("Google")
      ? "Google"
      : label.includes("Judge.me")
        ? "Judge.me"
        : label.includes("WhatsApp")
          ? "WhatsApp"
          : label.includes("Group")
            ? "Facebook Group"
            : "Facebook";

    const eventName = destination === "WhatsApp" ? "Contact" : "Lead";
    trackFacebookEvent(eventName, {
      content_name: label,
      content_category:
        destination === "WhatsApp" ? "Contact" : destination === "Facebook Group" ? "Community" : "Review",
      destination,
    });

    setToast(`Opening ${destination}`);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setToast(null), 2000);
  }, []);

  return (
    <main
      id="main"
      className="relative flex min-h-dvh flex-col items-center justify-between px-4 py-6 sm:px-6 sm:py-10"
    >
      {/* Status toast */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed left-1/2 top-6 z-50 -translate-x-1/2 rounded-lg border border-[rgba(243,240,234,0.14)] bg-card px-4 py-2 font-mono text-xs text-foreground transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          toast ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
        }`}
      >
        {toast ?? ""}
      </div>

      {/* Top showroom metadata bar */}
      <div className="flex w-full max-w-[520px] items-center justify-between gap-4 border-b border-border pb-3">
        <a
          href={STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit Universes RAW online store"
          className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
          <span>Universes RAW</span>
        </a>
        <span className="font-mono text-xs text-[var(--text-subtle)]">
          Uttara Sector 13 · Dhaka
        </span>
      </div>

      {/* Primary centered hub */}
      <div className="my-auto flex w-full max-w-[520px] flex-col items-center py-6 sm:py-8">
        {/* Fitted brand emblem */}
        <header className="flex w-full flex-col items-center">
          <a
            href={STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit universesraw.com"
            className="block w-full max-w-[280px] rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:max-w-[320px]"
          >
            <img
              src="/logo.jpg"
              alt="Universes RAW — Your Lifestyle & Your Rules"
              width={1080}
              height={450}
              className="aspect-[12/5] w-full object-cover object-[50%_52%] mix-blend-lighten"
              fetchPriority="high"
              decoding="async"
            />
          </a>
        </header>

        {/* Primary spotlight: Review options first */}
        <section
          aria-labelledby="page-title"
          className="animate-fade-up mt-6 w-full rounded-2xl border border-border bg-card p-5 sm:p-6"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h1
              id="page-title"
              className="font-serif text-[32px] leading-tight text-foreground sm:text-[36px]"
            >
              Leave a review
            </h1>
            <span className="font-mono text-xs text-[var(--text-subtle)]">~30 sec</span>
          </div>

          <p className="mt-1 text-sm leading-5 text-muted-foreground">
            Choose a platform to review your order or showroom visit
          </p>

          <div className="mt-5 flex flex-col gap-3">
            {/* Google Review — Primary */}
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Write a Google Review for Universes RAW"
              onClick={() => onLaunch("Write a Google Review for Universes")}
              className="flex items-center justify-between gap-4 rounded-lg bg-primary px-4 py-4 text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#d41725] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-white">
                  <GoogleMark />
                </span>
                <span className="text-left">
                  <span className="block text-[15px] font-medium text-white">
                    Review on Google
                  </span>
                  <span className="block text-[13px] text-white/85">
                    Google Maps &amp; Search listing
                  </span>
                </span>
              </span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-white"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>

            {/* Judge.me Verified Store Review */}
            <a
              href={JUDGEME_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Write a Judge.me store review for Universes RAW"
              onClick={() => onLaunch("Write a Judge.me Review for Universes")}
              className="flex items-center justify-between gap-4 rounded-lg border border-border bg-secondary px-4 py-4 text-foreground transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--border-strong)] hover:bg-[#2c2c31] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="flex flex-col items-start gap-2">
                <JudgeMeHorizontalLogo />
                <span className="block text-[13px] text-muted-foreground">
                  Verified storefront review · universesraw.com
                </span>
              </span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-muted-foreground"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>

            {/* Facebook Recommendations */}
            <a
              href={facebookReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Leave a Facebook recommendation for Universes RAW"
              onClick={() => onLaunch("Leave a Facebook Review for Universes")}
              className="flex items-center justify-between gap-4 rounded-lg border border-border bg-secondary px-4 py-4 text-foreground transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--border-strong)] hover:bg-[#2c2c31] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-white">
                  <FacebookBadgeMark />
                </span>
                <span className="text-left">
                  <span className="block text-[15px] font-medium text-foreground">
                    Recommend on Facebook
                  </span>
                  <span className="block text-[13px] text-muted-foreground">
                    Universes Official page reviews
                  </span>
                </span>
              </span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-muted-foreground"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          </div>
        </section>

        {/* Secondary actions: VIP Channel + Direct Order Support */}
        <div className="mt-4 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
          <aside
            aria-labelledby="vip-title"
            className="flex flex-col justify-between rounded-2xl border border-border bg-card p-4"
          >
            <div>
              <p className="font-mono text-xs text-[var(--text-subtle)]">VIP channel</p>
              <h2 id="vip-title" className="mt-1 text-sm font-medium text-foreground">
                New drops &amp; restocks
              </h2>
            </div>

            <a
              href={WHATSAPP_VIP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Join the Universes WhatsApp VIP channel"
              onClick={() => onLaunch("Join the Universes WhatsApp VIP channel")}
              className="mt-3 inline-flex h-10 w-full items-center justify-between rounded-lg bg-foreground px-3 text-xs font-medium text-background transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#e1ddd4] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="flex items-center gap-2">
                <WhatsAppMark />
                <span>Join WhatsApp</span>
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-background/70"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          </aside>

          <aside
            aria-labelledby="support-title"
            className="flex flex-col justify-between rounded-2xl border border-border bg-card p-4"
          >
            <div>
              <p className="font-mono text-xs text-[var(--text-subtle)]">Order support</p>
              <h2 id="support-title" className="mt-1 text-sm font-medium text-foreground">
                Sizing or delivery help
              </h2>
            </div>

            <a
              href={WHATSAPP_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Universes customer support on WhatsApp"
              onClick={() => onLaunch("Chat with Universes customer support on WhatsApp")}
              className="mt-3 inline-flex h-10 w-full items-center justify-between rounded-lg border border-border bg-secondary px-3 text-xs font-medium text-foreground transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--border-strong)] hover:bg-[#2a2a2e] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="flex items-center gap-2">
                <span className="text-muted-foreground">
                  <WhatsAppMark />
                </span>
                <span>Message team</span>
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-[var(--text-subtle)]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          </aside>

          {/* Facebook Review Group */}
          <aside
            aria-labelledby="group-title"
            className="flex flex-col justify-between rounded-2xl border border-border bg-card p-4 sm:col-span-2"
          >
            <div>
              <p className="font-mono text-xs text-[var(--text-subtle)]">Review group</p>
              <h2 id="group-title" className="mt-1 text-sm font-medium text-foreground">
                Share your experience with other customers
              </h2>
            </div>

            <a
              href={FACEBOOK_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Join the Universes Review Group on Facebook"
              onClick={() => onLaunch("Join the Universes Review Group on Facebook")}
              className="mt-3 inline-flex h-10 w-full items-center justify-between rounded-lg border border-border bg-secondary px-3 text-xs font-medium text-foreground transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--border-strong)] hover:bg-[#2a2a2e] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="flex items-center gap-2">
                <span className="text-muted-foreground">
                  <FacebookGroupMark />
                </span>
                <span>Join Facebook Review Group</span>
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-[var(--text-subtle)]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          </aside>
        </div>
      </div>

      {/* Footer & official links */}
      <footer className="flex w-full max-w-[520px] flex-col items-center gap-3 border-t border-border pt-4 sm:flex-row sm:justify-between">
        <span className="font-mono text-xs text-[var(--text-subtle)]">
          © {new Date().getFullYear()} Universes RAW
        </span>

        <nav aria-label="Universes official links" className="flex items-center gap-2">
          <a
            href="https://www.facebook.com/universesofficial"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Universes on Facebook"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--border-strong)] hover:bg-secondary hover:text-foreground active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <FacebookMark />
          </a>
          <a
            href="https://instagram.com/universesraw"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Universes on Instagram"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--border-strong)] hover:bg-secondary hover:text-foreground active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <InstagramMark />
          </a>
          <a
            href={STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit universesraw.com"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-card px-3 text-xs text-muted-foreground transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--border-strong)] hover:bg-secondary hover:text-foreground active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Globe className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span>universesraw.com</span>
          </a>
        </nav>
      </footer>
    </main>
  );
}
