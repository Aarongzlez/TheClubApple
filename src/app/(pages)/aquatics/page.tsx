import type { Metadata } from "next";
import { Accordion, ArrowLink, PageHero, Section, TrialBand } from "@/components/page";
import { club, external } from "@/lib/club";
import aquaClass from "../../../../public/images/aqua-class.jpg";
import loungers from "../../../../public/images/pool-loungers.jpg";
import sharks from "../../../../public/images/sharks.jpg";

export const metadata: Metadata = {
  title: "Pools & swimming",
  description: "Two indoor pools, an outdoor pool, swim lessons and the Sharks swim team at Club Apple in Idaho Falls.",
};

const pools = [
  { degrees: "83–85°", name: "Lap pool", detail: "Indoor, all year. Laps, lessons and classes." },
  { degrees: "93°", name: "Therapy pool", detail: "Indoor, all year. Warm, and easy on the joints." },
  { degrees: "80–85°", name: "Outdoor pool", detail: "Heated spring to fall, with in-water loungers and a splash pad." },
];

export default function Aquatics() {
  return (
    <>
      <PageHero
        title="Come on in."
        lead="The water's 93 degrees. Or 83, if you're here to work."
        photo={{ src: loungers, alt: "In-water loungers in the shallow end of the outdoor pool", position: "30% 60%" }}
      />
      <Section title="Three pools." tone="day" intro="All pools and the outdoor area close at 9 PM on Saturdays.">
        <ul className="pools">
          {pools.map((pool) => (
            <li key={pool.name}>
              <b>{pool.degrees}</b>
              <div>
                <h3>{pool.name}</h3>
                <p>{pool.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section
        title="Learn to swim."
        tone="night"
        photo={{ src: sharks, alt: "The Sharks swim team lined up along the pool edge", position: "50% 65%" }}
      >
        <Accordion
          name="lessons"
          items={[
            {
              title: "Splash Academy",
              meta: "Ages 3 to adult",
              body: <p>Private 30-minute lessons with the same coach every week. $30 for members, $110 for four.</p>,
            },
            {
              title: "Parent-tot",
              meta: "6 mo to 2 yrs",
              body: <p>Mondays or Wednesdays, 5:30 PM. You get in too. $20 a class, join or stop anytime.</p>,
            },
            {
              title: "Sharks swim team",
              meta: "Next step",
              body: <p>For kids who can swim a length. Mondays and Wednesdays, 4:00 to 5:30 PM, all year. $100 a month for members.</p>,
            },
            {
              title: "Adults",
              meta: "Any level",
              body: <p>Swim club on Wednesdays at 7:30 PM, free for members. Masters on Tuesdays at 6 AM, September to May.</p>,
            },
          ]}
        />
      </Section>
      <Section
        title="Work out wet."
        tone="day"
        flip
        intro="Aqua Zumba, Hydro-Fit, Hydro-Power, Poolates and Joint Effort. All included with membership."
        photo={{ src: aquaClass, alt: "A water aerobics class seen from above", position: "50% 60%" }}
      >
        <ArrowLink href={`${external.schedule}?categories=677539089`}>Water class schedule</ArrowLink>
        <p>
          Lessons and team questions: call {club.phone}, ext. 309.
        </p>
      </Section>
      <TrialBand title="Dip a toe in." />
    </>
  );
}
