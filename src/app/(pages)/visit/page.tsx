import type { Metadata } from "next";
import { ArrowLink, Facts, Section } from "@/components/page";
import { OpenStatus } from "@/components/open-status";
import { club } from "@/lib/club";

export const metadata: Metadata = {
  title: "Hours & directions",
  description: "Club Apple, 2030 Jennie Lee Drive, Idaho Falls. Open Monday 4:30 AM straight through to Saturday 10 PM.",
};

export default function Visit() {
  return (
    <>
      <section className="visit" data-tone="night">
        <div>
          <h1>Come by.</h1>
          <OpenStatus />
        </div>
        <Facts
          items={[
            ["Monday", "Opens 4:30 AM"],
            ["Tue to Fri", "24 hours"],
            ["Saturday", "Closes 10 PM (pools at 9 PM)"],
            ["Sunday", "11 AM to 7 PM"],
            ["Address", <a key="map" href={club.map}>{club.address}</a>],
            ["Phone", <a key="call" href={club.phoneHref}>{club.phone}</a>],
          ]}
        />
        <div className="button-row">
          <a className="button button-primary" href={club.map}>
            Get directions
          </a>
        </div>
      </section>
      <Section title="Playing tennis?" tone="day" intro="The indoor tennis courts are in a separate building.">
        <Facts
          items={[
            ["Address", <a key="map" href={club.tennisMap}>{club.tennisAddress}</a>],
            ["Phone", <a key="call" href={club.tennisPhoneHref}>{club.tennisPhone}</a>],
            ["Hours", "Call for today's court hours"],
          ]}
        />
        <ArrowLink href={club.tennisMap}>Directions to tennis</ArrowLink>
      </Section>
    </>
  );
}
