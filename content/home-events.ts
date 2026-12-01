// The home page's Events section: one featured event and a short "Coming up" list. Plain data,
// no server-only imports (the contact form reads `inviteRequest`). Turn the partner, speakers or
// registration on here; nothing else needs to change. Past/upcoming is decided on the server
// (lib/home-events.ts) from `startsAt` / `endsAt`, in New York time. While it's ahead and the
// events table has no upcoming event, Block 01 and /events show it too (the table wins).

export type Speaker = { name: string; title: string; company: string; headshot: string };

export type FeaturedEvent = {
  title: string;
  /** Shown as written. Keep it in step with startsAt / endsAt. */
  when: string;
  place: string;
  description: string;
  label: string;
  /** New York time, "YYYY-MM-DDTHH:MM". After `endsAt` the card shows "Past event" and no button. Null until the date is confirmed. */
  startsAt: string | null;
  endsAt: string | null;
  /** Set to an https URL to send the button there (new tab) instead of the contact form. */
  registrationUrl: string | null;
  registrationLabel: string;
  /** The button while there's no registrationUrl: /contact?about=<key>, message prefilled. Null: no button at all. */
  inviteRequest: { label: string; key: string; message: string } | null;
  /** The co-host's logo shows on this card and on /events's featured card only, never on "Coming up". */
  showPartner: boolean;
  partnerName: string;
  partnerLogoPath: string;
  /** The license line, shown on the same page as the logo while the partner shows. */
  partnerNotice: string[];
  showSpeakers: boolean;
  speakers: Speaker[];
};

/** One agenda line: the time (shown muted, mono) and what happens; each of `details` is its own line under it. */
export type AgendaItem = { time: string; item: string; details?: string[] };
/** A confirmed panelist: name, then role as written on the co-host's registration page. */
export type Panelist = { name: string; role: string };

export type ComingUp = { title: string; when: string; note: string; /** Its block, "Block 01 · Events". */ block: string };

/**
 * The next session (round 35, December 1, 2026): Session 2 of the series. No date, month, venue,
 * format or co-host until confirmed, and no button (no registration or invite request): the card
 * carries only the line below. `startsAt` / `endsAt` stay null (never "over") and `when` is empty.
 */
export const featuredEvent: FeaturedEvent = {
  title: "The series continues in the new year — next session to be announced.",
  when: "",
  place: "",
  description: "",
  label: "Series · Session 2",
  startsAt: null,
  endsAt: null,
  registrationUrl: null,
  registrationLabel: "Register",
  inviteRequest: null,
  showPartner: false,
  partnerName: "",
  partnerLogoPath: "",
  partnerNotice: [],
  showSpeakers: false,
  speakers: [],
};

/**
 * Past events on /events (newest first), each with its co-host, agenda and speakers as they
 * were (round 32, copied exactly from the co-host's registration page), and since round 35 its
 * photos and recap links. The co-host's logo shows on these cards with its license line on the
 * same page.
 */
export type Partner = { name: string; logoPath: string; notice: string[] };
/** A photo in /public, shown in the card's gallery; the first one spans the full width. */
export type EventPhoto = { src: string; alt: string };
/** An outbound recap link: shown only once `href` is set (never a placeholder). */
export type RecapLink = { label: string; href: string | null };
export type PastEvent = {
  title: string;
  /** The event's theme, shown a step brighter under the title. */
  theme: string;
  when: string;
  /** The venue as a building name, never a street address. */
  place: string;
  label: string;
  partner: Partner | null;
  /** The card's anchor; the first one is `agendaId`, so /events#agenda keeps working. */
  id: string;
  agenda: AgendaItem[];
  panelists: Panelist[];
  moderator: Panelist | null;
  photos: EventPhoto[];
  /** At the end of the card, as quiet text links (the only external links on it). */
  links: RecapLink[];
};

export const agendaId = "agenda";
export const kpmg: Partner = {
  name: "KPMG",
  /** The blue logo, cropped to its bounds (the black one is never used on the dark site). */
  logoPath: "/partners/kpmg-blue.png",
  notice: ["KPMG logo used under license. The KPMG trademarks are the sole property of KPMG International Cooperative."],
};

/** The Nov 16 photos, public/events/nov16-2026/01.jpg … 13.jpg in posting order (01 is the wide panel shot). */
const nov16Photos: EventPhoto[] = Array.from({ length: 13 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  return {
    src: `/events/nov16-2026/${n}.jpg`,
    alt: i === 0
      ? "The panel at the November 16, 2026 event at KPMG Two Manhattan West"
      : `Photo ${i + 1} of 13 from the November 16, 2026 event at KPMG Two Manhattan West`,
  };
});

export const pastEvents: PastEvent[] = [
  {
    title: "Series with KPMG — Nov 2026",
    theme: "Where Finance, Digital Assets and AI Meet",
    when: "Monday, November 16, 2026 · 5:00–8:00 pm ET",
    place: "KPMG Two Manhattan West",
    label: "Series · Session 1",
    partner: kpmg,
    id: agendaId,
    agenda: [
      { time: "5:00 PM", item: "Check-in" },
      {
        time: "5:20 PM",
        item: "Opening remarks from KPMG and the NYU Blockchain Society",
        details: ["Ruth Tang — Partner, KPMG", "Fang Zhang — Co-founder, NYU Blockchain Society"],
      },
      { time: "5:30–6:15 PM", item: "Speakers and panel" },
      { time: "6:15–8:00 PM", item: "Networking" },
    ],
    panelists: [
      { name: "John Conneely", role: "Global Head of Business Development, Sky Frontier Foundation" },
      { name: "Rob Hadick", role: "Managing Partner, Dragonfly" },
      { name: "Roshan Robert", role: "CEO, OKX US" },
      { name: "Will Su", role: "Digital Assets Research, BlackRock" },
      { name: "Adrian Wyland", role: "General Manager – Stablecoins, Payward" },
    ],
    moderator: { name: "Greg Genega", role: "Senior Advisor, KPMG" },
    photos: nov16Photos,
    // The LinkedIn posts. On future entries, a link whose href is null isn't shown.
    links: [
      { label: "Recap on LinkedIn", href: "https://lnkd.in/p/dmrX3Qd6" },
      { label: "Photos on LinkedIn", href: "https://lnkd.in/p/gZah9hiG" },
    ],
  },
];

/** /events's standing line under its subline: the shape of every event. */
export const eventFormat = "Each event: check-in and networking, brief remarks, a moderated panel with audience Q&A, then extended networking.";

export const comingUp: ComingUp[] = [
  { title: "Annual Conference", when: "Spring 2027", note: "Save the date coming soon", block: "Block 00 · Conference" },
];

/** The spotlight's kicker (round 29.1: the featured event is Block 01's next one, brought forward). */
export const spotlightKicker = "Block 01 · Events";

/** The featured event's button, wherever it shows (the spotlight, /events); null when it has none. */
export const featuredCta = () => featuredEvent.registrationUrl
  ? { label: featuredEvent.registrationLabel, href: featuredEvent.registrationUrl, external: true }
  : featuredEvent.inviteRequest
    ? { label: featuredEvent.inviteRequest.label, href: `/contact?about=${featuredEvent.inviteRequest.key}`, external: false }
    : null;

/** /contact?about=<key> → the message the contact form starts with (known keys only). */
export const contactPrefill = (key: string | null) =>
  key && key === featuredEvent.inviteRequest?.key ? featuredEvent.inviteRequest.message : null;
