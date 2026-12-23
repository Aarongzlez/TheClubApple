import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import type { Tone } from "@/lib/club";

export type Photo = { src: StaticImageData; alt: string; position?: string };

export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  const content = (
    <>
      {children} <ArrowRight aria-hidden="true" size={20} />
    </>
  );
  return href.startsWith("/") ? (
    <Link className="text-link" href={href}>
      {content}
    </Link>
  ) : (
    <a className="text-link" href={href}>
      {content}
    </a>
  );
}

/** Opening of every inner page: photo above, title and one sentence below. Type only when there is no photo. */
export function PageHero({
  title,
  lead,
  photo,
  children,
}: {
  title: string;
  lead: string;
  photo?: Photo;
  children?: React.ReactNode;
}) {
  return (
    <section className="page-hero" data-tone="night" data-photo={photo ? "" : undefined}>
      {photo && (
        <div className="page-hero-photo">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            preload
            sizes="(min-width: 960px) 50vw, 100vw"
            placeholder="blur"
            style={{ objectPosition: photo.position }}
          />
        </div>
      )}
      <div className="page-hero-copy">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {children}
      </div>
    </section>
  );
}

export function Section({
  title,
  intro,
  tone = "night",
  photo,
  flip = false,
  children,
}: {
  title: string;
  intro?: string;
  tone?: Tone;
  photo?: Photo;
  flip?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section className="panel" data-tone={tone} data-photo={photo ? (flip ? "left" : "right") : undefined}>
      <div className="panel-head">
        <h2>{title}</h2>
        {intro && <p>{intro}</p>}
      </div>
      {photo && (
        <div className="panel-photo">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 960px) 45vw, 100vw"
            placeholder="blur"
            style={{ objectPosition: photo.position }}
          />
        </div>
      )}
      <div className="panel-body">{children}</div>
    </section>
  );
}

/** Label and value pairs, one per line. */
export function Facts({ items }: { items: readonly (readonly [label: string, value: React.ReactNode])[] }) {
  return (
    <dl className="facts">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Rows that open one at a time, so a long list still fits on one screen. */
export function Accordion({
  name,
  items,
}: {
  name: string;
  items: readonly { title: string; meta?: string; body: React.ReactNode }[];
}) {
  return (
    <div className="accordion">
      {items.map((item, index) => (
        <details key={item.title} name={name} open={index === 0}>
          <summary>
            <span>{item.title}</span>
            {item.meta && <span className="accordion-meta">{item.meta}</span>}
            <Plus aria-hidden="true" size={20} />
          </summary>
          <div className="accordion-body">{item.body}</div>
        </details>
      ))}
    </div>
  );
}

export function TrialBand({ title = "Come see it." }: { title?: string }) {
  return (
    <section className="trial-band" data-tone="night">
      <h2>{title}</h2>
      <p>A free trial and a tour. No obligation, no pressure.</p>
      <div className="button-row">
        <Link className="button button-primary" href="/free-trial">
          Try it free
        </Link>
        <Link className="button button-secondary" href="/visit">
          Hours &amp; directions
        </Link>
      </div>
    </section>
  );
}
