import Image from "next/image";
import Link from "next/link";
import { comingUp, featuredCta, featuredEvent as ev, spotlightKicker, type Partner, type PastEvent } from "@/content/home-events";
import { EVENTS_PATH } from "@/lib/event-fields";
import Icon from "./Icon";

/** The featured event's button: "Request an invite" (the contact form), "Register" in a new tab, or nothing. */
export function FeaturedCta({ className = "btn btn-w" }: { className?: string }) {
  const cta = featuredCta();
  if (!cta) return null;
  return cta.external
    ? <a className={className} href={cta.href} target="_blank" rel="noopener">{cta.label} <Icon name="arrow-up-right" /><span className="sr"> (opens in a new tab)</span></a>
    : <Link className={className} href={cta.href}>{cta.label}</Link>;
}

/** The featured event's co-host, while showPartner is on (content/home-events.ts); else null. */
export const featuredPartner = (): Partner | null =>
  ev.showPartner && ev.partnerName ? { name: ev.partnerName, logoPath: ev.partnerLogoPath, notice: ev.partnerNotice } : null;

/**
 * "Co-hosted with" and the co-host's logo: the blue logo on a small white tile, since the site is
 * dark in every theme. Never recolored. Wherever it shows, PartnerNotice shows on the same page.
 */
export function FeaturedPartner({ partner }: { partner: Partner | null }) {
  if (!partner) return null;
  return (
    <p className="ev-partner">
      <span className="mono">Co-hosted with</span>
      <span className="ev-tile"><Image src={partner.logoPath} alt={partner.name} width={1198} height={491} /></span>
    </p>
  );
}

/**
 * A past event's agenda and speakers (round 32), on /events only, under "Co-hosted with". Times
 * and labels muted, content in the foreground, hairlines between rows.
 */
export function FeaturedProgram({ event: e }: { event: PastEvent }) {
  return (
    <>
      {e.agenda.length > 0 && (
        <section id={e.id} className="ev-prog" aria-labelledby={`${e.id}-h`}>
          <h4 id={`${e.id}-h`} className="ev-k mono">Agenda</h4>
          <ol className="ev-rows ev-agenda">
            {e.agenda.map((a) => (
              <li key={a.time}>
                <span className="ev-t mono">{a.time}</span>
                <span>{a.item}{a.details?.map((d) => <span key={d} className="ev-d">{d}</span>)}</span>
              </li>
            ))}
          </ol>
        </section>
      )}
      {(e.panelists.length > 0 || e.moderator) && (
        <section className="ev-prog" aria-labelledby={`${e.id}-speakers-h`}>
          <h4 id={`${e.id}-speakers-h`} className="ev-k mono">Speakers</h4>
          <ul className="ev-rows ev-ppl">
            {e.panelists.map((p) => <li key={p.name}><b>{p.name}</b><span>{p.role}</span></li>)}
            {e.moderator && <li><span className="ev-t mono">Moderated by</span><b>{e.moderator.name}</b><span>{e.moderator.role}</span></li>}
          </ul>
        </section>
      )}
    </>
  );
}

/**
 * A past event's photos (round 35): a grid of tiles cropped to one ratio, the first spanning the
 * full width; each opens the full photo. Then the recap links (set ones only), as quiet text links.
 */
export function PastEventRecap({ event: e }: { event: PastEvent }) {
  const links = e.links.filter((l): l is { label: string; href: string } => Boolean(l.href));
  return (
    <>
      {e.photos.length > 0 && (
        <section className="ev-prog" aria-labelledby={`${e.id}-photos-h`}>
          <h4 id={`${e.id}-photos-h`} className="ev-k mono">Photos</h4>
          <ul className="ev-photos">
            {e.photos.map((p, i) => (
              <li key={p.src}>
                <a href={p.src} target="_blank" rel="noopener">
                  <Image src={p.src} alt={p.alt} fill sizes={i === 0 ? "(max-width: 860px) 100vw, 1120px" : "(max-width: 600px) 50vw, 360px"} />
                  <span className="sr"> (opens the full photo in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      {links.length > 0 && (
        <p className="ev-recap">
          {links.map((l) => (
            <a key={l.label} className="go" href={l.href} target="_blank" rel="noopener">
              {l.label} <Icon name="arrow-up-right" /><span className="sr"> (opens in a new tab)</span>
            </a>
          ))}
        </p>
      )}
    </>
  );
}

/** The license line(s), on every page that shows a co-host's logo (each notice once). */
export function PartnerNotice({ partners }: { partners: (Partner | null)[] }) {
  const lines = [...new Set(partners.flatMap((p) => p?.notice ?? []))];
  if (!lines.length) return null;
  return <div className="ev-notice" data-bg="dim">{lines.map((l) => <p key={l}>{l}</p>)}</div>;
}

/**
 * The spotlight on Block 01 (content/home-events.ts): a full-width band inside "The chain so far"
 * right under the blocks, with a connector from Block 01's card down into it to the featured event,
 * drawn as an active block (a past one as a confirmed block), and "Coming up" as dashed blocks still
 * being mined, each with its block. The kicker and "Coming up" share the first grid row, the
 * featured card and the list the second, so both columns line up. The partner and speakers show
 * only when switched on there, the partner only on the featured card. `over` comes from the server
 * (featuredEventOver).
 */
export default function HomeEvents({ over }: { over: boolean }) {
  const speakers = ev.showSpeakers ? ev.speakers : [];
  return (
    <div className="spot" id="events">
      <div className="wrap spot-in">
        <span className="spot-link" aria-hidden="true"><i></i><b></b></span>
        <div className="evs-grid">
          <p className="spot-k mono" data-bg="dim">{spotlightKicker}{over ? "" : " · Up next"}</p>
          <h3 className="ev-up-h mono" data-bg="dim">Coming up</h3>
          <article className={`blk ev-feat ${over ? "confirmed" : "active"}`} data-bg="dim" aria-labelledby="ev-feat-h">
            <span className="frame" aria-hidden="true">
              <i className="e t"></i><i className="e r"></i><i className="e b"></i><i className="e l"></i>
              <b className="c tl"></b><b className="c tr"></b><b className="c br"></b><b className="c bl"></b>
            </span>
            <div className="bhead mono">
              <span>{ev.label}</span>
              <span className={over ? "st" : "st pend"}><i></i>{over ? "Past event" : "Upcoming"}</span>
            </div>
            <h3 id="ev-feat-h">{ev.title}</h3>
            {(ev.when || ev.place) && <p className="ev-when">{[ev.when, ev.place].filter(Boolean).join(" · ")}</p>}
            {ev.description && <p>{ev.description}</p>}
            <FeaturedPartner partner={featuredPartner()} />
            {speakers.length > 0 && (
              <ul className="ev-speakers" aria-label="Speakers">
                {speakers.map((s) => (
                  <li key={s.name}>
                    <Image src={s.headshot} alt="" width={48} height={48} />
                    <span><b>{s.name}</b><span>{s.title}, {s.company}</span></span>
                  </li>
                ))}
              </ul>
            )}
            {!over && (
              <div className="blk-acts">
                <FeaturedCta />
                <Link className="go" href={EVENTS_PATH}>See the series <Icon name="arrow-right" /></Link>
              </div>
            )}
          </article>
          <ol className="ev-up" data-bg="dim" aria-label="Coming up">
            {comingUp.map((c) => (
              <li key={c.title}>
                <span className="ev-blk mono">{c.block}</span>
                <b>{c.title}</b>
                <span className="mono">{c.when}</span>
                <span className="ev-note">{c.note}</span>
              </li>
            ))}
          </ol>
        </div>
        <PartnerNotice partners={[featuredPartner()]} />
      </div>
    </div>
  );
}
