import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="content">
      <section className="trial-band not-found" data-tone="night">
        <h1>Wrong locker room.</h1>
        <p>That page doesn&rsquo;t exist, or it moved.</p>
        <div className="button-row">
          <Link className="button button-primary" href="/">
            Back to the club
          </Link>
        </div>
      </section>
    </main>
  );
}
