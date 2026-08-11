/**
 * English copy — the source of truth for every user-facing string on the site.
 *
 * `de.ts` is typed as `typeof en`, so adding a key here and forgetting the German
 * translation is a build error, not a silently-English paragraph in production.
 * Add keys here first.
 */
export const en = {
  meta: {
    title: "TabMates — Split the tab, not the friendship",
    description:
      "Free, open-source expense splitting for friends, flatmates and travel groups. Track who paid for what, settle up in the fewest transfers. Works offline. No ads, no tracking.",
    ogAlt: "TabMates — shared expenses without the spreadsheet",
  },

  nav: {
    features: "Features",
    howItWorks: "How it works",
    privacy: "Privacy",
    openSource: "Open source",
    skipToContent: "Skip to content",
  },

  theme: {
    toggle: "Switch between light and dark theme",
  },

  lang: {
    /* Language names themselves are endonyms from LOCALE_META, not copy: a picker
       that says "Deutsch" is what the German speaker looking for it recognises. */
    label: "Language",
    switchTo: "Change language",
  },

  cta: {
    webApp: "Open the web app",
    googlePlay: "Get it on Google Play",
    apk: "Download the APK",
  },

  hero: {
    eyebrow: "Free · Open source · No tracking",
    headline: ["Split the tab,", "not the friendship."],
    sub: "Track who paid for what in your group and settle up with the fewest transfers. Free, offline-first, no ads, no tracking.",
    screenshotAlt:
      "The TabMates home screen, showing a positive net balance and a list of expense groups",
  },

  features: {
    heading: "Everything a shared tab needs",
    sub: "Real groups are messy: one person fronts the hotel, someone else buys the groceries, and half the receipts never make it onto a list.",
    items: [
      {
        title: "Smart settle-up",
        body: "Clears the group's debts with the fewest possible transfers. Six people, two payments — not fifteen.",
      },
      {
        title: "Works offline",
        body: "Add expenses on a mountain, a plane or a dead-zone basement bar. Everything syncs the moment you're back online.",
      },
      {
        title: "Any currency",
        body: "Pay in yen, split in euros. Each expense keeps its own currency and locks in the exchange rate from the day it happened.",
      },
      {
        title: "Four ways to split",
        body: "Equally, by exact amounts, by percentage or by shares. Because the person with the single room shouldn't pay the same.",
      },
      {
        title: "Placeholders",
        body: "Add a seat for someone before they've even installed the app. They claim it later with an invite link and inherit their whole history.",
      },
      {
        title: "No account needed",
        body: "Continue as a guest with nothing but a username. Add an email later if you want your groups on more than one device.",
      },
    ],
  },

  showcase: {
    heading: "See it in action",
    sub: "The same app on your phone, your laptop and the web.",
    items: [
      {
        title: "Know where you stand",
        body: "One balance per group, and one number across all of them.",
        alt: "The balances tab of a group, showing who lent what and a settle-up button",
      },
      {
        title: "Every bill in one place",
        body: "The whole group's spending in one list, with what you lent and what the trip has cost so far.",
        alt: "A group's transaction list with flights, accommodation and dinner entries, above cards for the amount you lent and the total spent",
      },
      {
        title: "Simple unless you need more",
        body: "Fill three fields and you're done. Change the fourth and the same expense splits by amount, percentage or shares.",
        alt: "The new-entry form with an amount, a description, who paid and how the expense is split",
      },
      {
        title: "See who added what",
        body: "Every add, edit and settlement lands in a feed the whole group can read.",
        alt: "The activity feed showing recent expense changes by group members",
      },
    ],
  },

  howItWorks: {
    heading: "Three steps, then forget about it",
    steps: [
      {
        title: "Create a group",
        body: "Name it, pick an icon and a default currency, then share the invite link. Flatshare, holiday, dinner club — whatever it is.",
      },
      {
        title: "Add expenses as they happen",
        body: "Anyone in the group can log what they paid. Split it however makes sense for that particular bill.",
      },
      {
        title: "Settle up",
        body: "TabMates works out the shortest set of payments that clears everyone. Pay up, mark it done, move on.",
      },
    ],
  },

  privacyBlock: {
    heading: "Your group's money is nobody else's business",
    sub: "Most expense-splitting apps make money from you. This one doesn't make money at all.",
    claims: [
      {
        title: "No ads, ever",
        body: "There is no advertising SDK in the app, and no plan to add one.",
      },
      {
        title: "No analytics",
        body: "Analytics collection isn't just absent — it's explicitly switched off in the app's own manifest. We can't see what you tap.",
      },
      {
        title: "Hosted in Germany",
        body: "The backend runs on servers in the EU, operated by us. Your expenses aren't sitting in someone else's data warehouse.",
      },
      {
        title: "Delete it all, instantly",
        body: "Delete your account from inside the app and it's gone right away — no email to support, no waiting period.",
      },
    ],
    link: "Read the full privacy policy",
  },

  openSource: {
    heading: "Read the code. Run it yourself.",
    body: "TabMates is licensed under the GPLv3 — the app and the server both. Audit what it does with your data, file an issue, send a patch, or host the whole thing on your own machine. Nothing is hidden behind a build server.",
    appRepo: "App source",
    serverRepo: "Server source",
    licence: "GPL-3.0",
  },

  faq: {
    heading: "Questions",
    items: [
      {
        q: "Is it really free?",
        a: "Yes. No subscription, no premium tier, no ads, no upsell. It's a GPLv3 open-source project, not a business.",
      },
      {
        q: "Do I need an account?",
        a: "No. “Continue as guest” gets you a working account with just a username. The trade-off: a guest account lives on one device, so you'd lose your groups by logging out or switching phones. Adding an email at any point fixes that.",
      },
      {
        q: "Does it work without internet?",
        a: "Yes. Everything is stored on your device first and synced afterwards. You can add expenses fully offline; entries waiting to sync are marked as such, and go out as soon as you have a connection again.",
      },
      {
        q: "Can we use different currencies?",
        a: "Yes. Every group has a default currency, and any individual expense can be recorded in another one. The exchange rate is locked in when you enter it, so a later rate change doesn't quietly rewrite what people owe.",
      },
      {
        q: "What happens to my data?",
        a: "Your groups and expenses stay on your device and on our servers in the EU. There are no analytics, no ad networks and no third-party sign-in. The full detail — including the handful of providers the app needs for push notifications, email and bot protection — is in the privacy policy.",
      },
      {
        q: "Is there an iPhone version?",
        a: "The iOS build exists — TabMates is one shared codebase across Android, iOS, desktop and web — but it isn't publicly distributed yet. In the meantime the web app works on iPhone and can be added to your home screen.",
      },
    ],
  },

  ctaBand: {
    heading: "Start your first tab",
    sub: "Open the web app in your browser, or install it on Android. No sign-up needed to try it.",
  },

  footer: {
    tagline: "Shared expenses for friends, flatmates and travel groups.",
    productHeading: "Product",
    legalHeading: "Legal",
    projectHeading: "Project",
    webApp: "Web app",
    privacy: "Privacy policy",
    imprint: "Imprint",
    accountDeletion: "Delete your account",
    github: "GitHub",
    releases: "Releases",
    licence: "Licensed under the GPLv3.",
    copyright: "TabMates",
    builtWith:
      "No cookies. No analytics. No third-party requests on this page.",
  },

  legal: {
    privacyTitle: "Privacy policy",
    imprintTitle: "Imprint",
    lastUpdated: "Last updated",
    tocHeading: "On this page",
    backHome: "Back to home",
  },

  notFound: {
    title: "Page not found",
    body: "That link doesn't lead anywhere. It may have moved, or never existed.",
    action: "Back to home",
  },
};

/**
 * Deliberately no `as const`: that would narrow every value to its own string
 * literal, and `de: Strings` would then fail to compile because "Funktionen" is
 * not the literal "Features". Widened to `string`, the type still enforces that
 * every key exists in every locale, which is the check that actually matters.
 */
export type Strings = typeof en;
