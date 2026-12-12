// Single place for names, links, and business settings.
// Anything that changes when Wardlume goes paid lives here.

export const site = {
  name: 'Wardlume',
  url: 'https://wardlume.shipronin.com',
  tagline: 'Cast a watching ward over your Mac.',
  subtitle: 'See your AI agents work. Intruders can’t.',
  description:
    "Wardlume locks your Mac's keyboard, mouse and trackpad behind a glass shield while AI agents keep working in view. Unlock with Touch ID or Apple Watch.",
  author: 'Arpit Agarwal',
  requirements: 'macOS Tahoe 26+ · Apple Silicon',

  // Public storefront repo: releases, issues, discussions, and the canonical
  // CHANGELOG / SAFETY / PRIVACY / TERMS that the site renders.
  repo: 'arpitagarwal1301/wardlume',
  brew: {
    tap: 'arpitagarwal1301/tap',
    install: [
      'brew tap arpitagarwal1301/tap',
      'brew trust arpitagarwal1301/tap',
      'brew install --cask wardlume',
    ],
    upgrade: 'brew upgrade --cask wardlume',
    uninstall: 'brew uninstall --cask wardlume',
  },

  links: {
    github: 'https://github.com/arpitagarwal1301/wardlume',
    releases: 'https://github.com/arpitagarwal1301/wardlume/releases',
    issues: 'https://github.com/arpitagarwal1301/wardlume/issues/new/choose',
    discussions: 'https://github.com/arpitagarwal1301/wardlume/discussions',
    permissionPilot: 'https://github.com/arpitagarwal1301/PermissionPilot',
    youtube: 'https://www.youtube.com/@ShipRonin',
  },

  // YouTube walkthroughs. Played from youtube-nocookie.com, and only after a click:
  // until then the page shows nothing from YouTube. `ratio` is the video's own shape.
  videos: {
    // Home hero "See how it works" link, opens in a lightbox.
    short: { id: 'pMvfNJ1TlbA', title: 'Wardlume: lock your Mac’s keyboard while AI agents keep working', length: '0:33', ratio: '4 / 3' },
    // Top of the Docs overview (/docs). `poster` is the YouTube thumbnail, saved in public/img.
    full: { id: '_nMWcJ6VnGs', title: 'Wardlume: lock your Mac while AI agents keep working, plus every setting explained', length: '4:35', ratio: '16 / 9', poster: '/img/video-tour.jpg',
      caption: 'The whole app in 4½ minutes: locking, unlocking and every setting.' },
  },

  // Leave empty to hide. Shown on Support and Pricing.
  contactEmail: 'hello@shipronin.com',

  // Top-of-home banner: the newest release's headline feature. Update it each release.
  banner: {
    latest: 'Wardlume Pro, with a free trial',
  },

  // Home-page "Macs warded" counter: every GitHub release download (website,
  // Homebrew, in-app updates), refreshed hourly. `extra` is for copies shared outside GitHub; only add an
  // accurate, documented number. `variant` is the hero style: 'laurel' (award
  // badge), 'count' (big centered number) or 'inline' (one quiet line).
  // extra: 1.x downloads (v1.0.0–v1.9.0), frozen when those public releases were removed on
  // 2026-12-11. GitHub's total was 175 on 2026-12-10 09:26 UTC (deploy log), before 2.0 existed.
  downloads: { show: true, variant: 'laurel' as 'inline' | 'count' | 'laurel', extra: 175, minimum: 1 },

  // Search engine ownership tokens (Google Search Console / Bing Webmaster Tools).
  // Paste the content="…" value of each verification meta tag here.
  verification: { google: 'TYYKYcZFc7BVzrRpWoQtXpr_djAfHCMSFfRJ9rlpDao', bing: '' },
  // IndexNow (Bing, Yandex, Seznam…): public/<key>.txt holds the same value.
  indexNowKey: '52e7367371f04df9bed7960be2121664',

  // Cookieless analytics. Leave empty for none (the default).
  // e.g. goatcounter: 'wardlume' → https://wardlume.goatcounter.com
  analytics: { goatcounter: 'wardlume' },
} as const;

// mode 'free'  → personal use free, donations + commercial-license contact.
// mode 'paid'  → Wardlume Pro: trial, one-time price, Dodo Payments checkout,
//                refund policy. Flip when v2.0 (licensing) ships.
export const pricing: {
  mode: 'free' | 'paid';
  donate: { label: string; href: string; note: string }[];
  commercial: { label: string; href: string };
  paid: {
    product: string;
    plan: string;
    /** What people pay now. */
    price: string;
    /** Shown struck through next to `price`; '' hides it. */
    listPrice: string;
    /** e.g. 'Introductory price'; '' hides the label. */
    saleLabel: string;
    /** e.g. 'Jan 31' → "Launch price until Jan 31"; '' for no end date. */
    saleEnds: string;
    macs: number;
    trialHours: number;
    /** Checkout link (Dodo Payments, once approved). Empty → Buy points at the contact page. */
    checkoutURL: string;
    features: string[];
  };
} = {
  mode: 'paid',
  donate: [
    {
      label: 'Sponsor on GitHub',
      href: 'https://github.com/sponsors/arpitagarwal1301',
      note: 'Monthly or one-time. GitHub takes no fee.',
    },
    // { label: 'Buy me a coffee', href: 'https://ko-fi.com/…', note: 'One-time tip.' },
  ],
  commercial: {
    label: 'Ask about a commercial license',
    href: 'https://github.com/arpitagarwal1301/wardlume/discussions',
  },
  paid: {
    product: 'Wardlume Pro',
    plan: 'Lifetime',
    price: '$15',
    listPrice: '$29',
    saleLabel: 'Introductory price',
    saleEnds: '',
    macs: 2,
    /** Must match TRIAL_HOURS on the license server. Shown as days and hours. */
    trialHours: 168,
    checkoutURL: 'https://checkout.dodopayments.com/buy/pdt_0NtokFAOhFFZVGPnl8lDA?quantity=1',
    features: [
      'The see-through ward on every display',
      'Touch ID, password & Apple Watch unlock',
      'Live glass look',
      'Intruder photo of failed unlocks',
      'Auto-ward when you go idle',
      'Character reaction packs',
      'Every future update',
    ],
  },
};
