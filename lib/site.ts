export const SITE = {
  COMPANY_NAME: "Minimalist Studio",
  TAGLINE: "少ない編集で、最大の成果を。",
  DESCRIPTION:
    "ミニマリスト思想で、ムダなく伝わるYouTubeを設計・制作・運用します。戦略から撮影・編集、分析までワンストップ。",
  PRIMARY_CTA_TEXT: "無料相談",
  CONTACT_EMAIL: "info@example.com",
  SOCIAL_X: "https://x.com/youraccount",
  SOCIAL_YOUTUBE: "https://www.youtube.com/@yourchannel",
  ADDRESS: "Tokyo, Japan",
  PHONE: "03-0000-0000",
  FEATURED_VIDEO_IDS: ["dQw4w9WgXcQ", "2vjPBrBU-TM"],
  COLOR: {
    PRIMARY: "#ffffff",
    BG: "#0a0a0a",
    FG: "#ffffff",
    MUTED: "#111111",
    SUBTLE: "#e5e7eb"
  },
  DOMAIN: process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000"
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "会社紹介" },
  { href: "/services", label: "サービス" },
  { href: "/works", label: "実績" },
  { href: "/pricing", label: "料金" },
  { href: "/contact", label: "お問い合わせ" }
];

export const FOOTER_LINKS = [
  { href: "/privacy", label: "プライバシー" },
  { href: "/terms", label: "利用規約" }
];
