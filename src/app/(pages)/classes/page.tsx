import type { Metadata } from "next";
import { Accordion, ArrowLink, PageHero, Section, TrialBand } from "@/components/page";
import { WeekBoard } from "@/components/week-board";
import { external } from "@/lib/club";
import cycling from "../../../../public/images/cycling.jpg";
import lunge from "../../../../public/images/lunge.jpg";

export const metadata: Metadata = {
  title: "Classes",
  description: "500+ group classes a month in Idaho Falls: BodyPump, yoga, cycling, Zumba, water aerobics and more.",
};

export default function Classes() {
  return (
    <>
      <PageHero
        title="500+ a month."
        lead="Every one of them is included. Pick a mood, not a package."
        photo={{ src: cycling, alt: "A cycling class riding under black light with a glowing mountain mural", position: "50% 60%" }}
      >
        <ArrowLink href={external.schedule}>Full class schedule</ArrowLink>
      </PageHero>
      <Section title="Pick a mood." tone="night">
        <Accordion
          name="class-types"
          items={[
            { title: "Lift", meta: "Strength", body: <p>Les Mills BodyPump, CT45, Functional Fitness. Barbells, music and a coach watching your back.</p> },
            { title: "Sweat", meta: "Cardio", body: <p>Zumba, High Fitness, Surge Fit, Cardio Fuse, Step.</p> },
            { title: "Ride", meta: "Cycle", body: <p>Coach by Color indoor cycling, where your bike light tells you how hard to push.</p> },
            {
              title: "Breathe",
              meta: "Mind & body",
              body: (
                <>
                  <p>Yoga from first class to lifelong habit. Pilates, Barre and MELT have their own studio.</p>
                  <ArrowLink href="/programs/pilates-barre-melt">Pilates, Barre &amp; MELT</ArrowLink>
                </>
              ),
            },
            {
              title: "Float",
              meta: "Water",
              body: (
                <>
                  <p>Aqua Zumba, Hydro-Fit, Hydro-Power, Poolates and Joint Effort.</p>
                  <ArrowLink href="/aquatics">Aquatics</ArrowLink>
                </>
              ),
            },
          ]}
        />
      </Section>
      <Section
        title="Set your watch."
        tone="day"
        intro="Regulars with a fixed slot. Classes change weekly, so check the full schedule before you drive over."
      >
        <WeekBoard />
        <ArrowLink href={external.schedule}>Full class schedule</ArrowLink>
      </Section>
      <Section
        title="Take it outside."
        tone="night"
        intro="The Fitness Foundry is our members-only outdoor gym: power racks, tires, battle ropes and a turf track."
        photo={{ src: lunge, alt: "A member lunging under the shade sails at the Fitness Foundry", position: "70% 50%" }}
      >
        <p>In season, Mon to Sat 6 AM to 10 PM, Sun 11 AM to 7 PM. A few hours are reserved for personal training.</p>
      </Section>
      <TrialBand title="First one's free." />
    </>
  );
}
