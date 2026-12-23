import type { Metadata } from "next";
import { ArrowLink, PageHero, Section, TrialBand } from "@/components/page";
import { external } from "@/lib/club";
import aerobics from "../../../../public/images/aerobics-80s.jpg";
import downtown from "../../../../public/images/downtown-athletic-club.jpg";

export const metadata: Metadata = {
  title: "About",
  description: "A family business that opened in downtown Idaho Falls in 1986 and grew into a 60,000 square foot health club.",
};

const history = [
  { year: "1986", event: "The Vucovich family opens the Downtown Athletic Club: 3,500 square feet." },
  { year: "1990", event: "A bigger home on the west side." },
  { year: "1997", event: "We take over the city's oldest racquet club." },
  { year: "2002", event: "The 60,000 square foot club opens." },
  { year: "2004", event: "The tennis building is remodeled." },
];

export default function About() {
  return (
    <>
      <PageHero
        title="It started small."
        lead="Club Apple started in 1986 with 13 weight machines and a basement aerobics studio."
        photo={{ src: aerobics, alt: "An aerobics class posing in the studio in the club's early years", position: "50% 60%" }}
      />
      <Section
        title="How we got here."
        tone="night"
        photo={{ src: downtown, alt: "The Downtown Athletic Club storefront with cars parked outside", position: "50% 50%" }}
      >
        <ol className="timeline">
          {history.map((item) => (
            <li key={item.year}>
              <b>{item.year}</b>
              <span>{item.event}</span>
            </li>
          ))}
        </ol>
      </Section>
      <Section
        title="Work here."
        tone="day"
        intro="Trainers, lifeguards, front desk, child care. If you like people and mornings, or nights, have a look."
      >
        <ArrowLink href={external.careers}>Careers</ArrowLink>
      </Section>
      <TrialBand />
    </>
  );
}
