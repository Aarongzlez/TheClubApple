import type { Metadata } from "next";
import { Accordion, ArrowLink, PageHero, Section, TrialBand } from "@/components/page";
import cafe from "../../../../public/images/cafe.jpg";
import entry from "../../../../public/images/club-entry.jpg";
import sauna from "../../../../public/images/sauna.jpg";

export const metadata: Metadata = {
  title: "The club",
  description: "60,000 square feet in Idaho Falls: strength and cardio floors, women's studio, sauna, steam, massage and cafe.",
};

export default function TheClub() {
  return (
    <>
      <PageHero
        title="60,000 square feet."
        lead="Enough room that you can always find your corner of it."
        photo={{ src: entry, alt: "The two-story lobby and front desk", position: "60% 50%" }}
      />
      <Section title="On the floor." tone="night">
        <Accordion
          name="floor"
          items={[
            { title: "Cardio", meta: "100+ machines", body: <p>Treadmills, ellipticals and bikes, most with their own screen.</p> },
            { title: "Strength", meta: "Racks & platforms", body: <p>Racks, lifting platforms, plate-loaded machines and dumbbells.</p> },
            {
              title: "Women's studio",
              meta: "Women only",
              body: <p>Cardio, circuit machines and dumbbells, connected directly to the women&rsquo;s locker room.</p>,
            },
            {
              title: "Fitness Foundry",
              meta: "Outdoors, in season",
              body: (
                <>
                  <p>Racks, tires, ropes and turf, under shade sails.</p>
                  <ArrowLink href="/classes">Classes in the Foundry</ArrowLink>
                </>
              ),
            },
            {
              title: "Pools & courts",
              meta: "3 pools, 5 sports",
              body: (
                <>
                  <ArrowLink href="/aquatics">Pools</ArrowLink>
                  <ArrowLink href="/courts">Courts</ArrowLink>
                </>
              ),
            },
          ]}
        />
      </Section>
      <Section
        title="Now do nothing."
        tone="night"
        photo={{ src: sauna, alt: "Glowing wooden benches in the sauna", position: "40% 50%" }}
      >
        <Accordion
          name="recovery"
          items={[
            { title: "Sauna, steam & hot tubs", body: <p>In the locker room wet areas, steps from the showers.</p> },
            {
              title: "Massage",
              body: (
                <>
                  <p>Licensed therapists, 30 to 90 minutes. Open to non-members.</p>
                  <ArrowLink href="/programs/massage">Massage</ArrowLink>
                </>
              ),
            },
            { title: "Red light & tanning", body: <p>Tanning is free with every membership. Red light therapy is open to everyone.</p> },
          ]}
        />
      </Section>
      <Section
        title="Stay a while."
        tone="day"
        flip
        intro="Smoothies, coffee and free Wi-Fi in the cafe. Supplements and lululemon in the pro shop."
        photo={{ src: cafe, alt: "The club cafe with tables and a drinks counter", position: "60% 50%" }}
      >
        <p>Locker rooms for men, women, boys, girls and families. Towels are on us.</p>
      </Section>
      <TrialBand title="Take the tour." />
    </>
  );
}
