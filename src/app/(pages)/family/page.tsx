import type { Metadata } from "next";
import { Accordion, ArrowLink, Facts, PageHero, Section, TrialBand } from "@/components/page";
import { club } from "@/lib/club";
import nursery from "../../../../public/images/nursery.jpg";
import splashPad from "../../../../public/images/splash-pad.jpg";
import swimKids from "../../../../public/images/swim-kids.jpg";

export const metadata: Metadata = {
  title: "Family & kids",
  description: "Child care from six weeks, swim lessons, taekwondo, a youth studio and birthday parties in Idaho Falls.",
};

export default function Family() {
  return (
    <>
      <PageHero
        title="Bring the kids."
        lead="From six weeks old to too cool for this, there's a place for them here."
        photo={{ src: swimKids, alt: "Two girls smiling at the edge of the pool", position: "50% 60%" }}
      />
      <Section title="By age." tone="day">
        <Accordion
          name="ages"
          items={[
            {
              title: "The Treehouse",
              meta: "From 6 weeks",
              body: <p>Child care while you train: toys, books and group activities, in the club.</p>,
            },
            {
              title: "Swimming",
              meta: "From 6 months",
              body: (
                <>
                  <p>Parent-tot classes first, private lessons from age 3, then the Sharks team.</p>
                  <ArrowLink href="/aquatics">Swim lessons</ArrowLink>
                </>
              ),
            },
            {
              title: "Taekwondo",
              meta: "From 4",
              body: (
                <>
                  <p>A class of their own for ages 4 to 6, then all ages together.</p>
                  <ArrowLink href="/programs/taekwondo">Taekwondo</ArrowLink>
                </>
              ),
            },
            {
              title: "Youth studio (YES)",
              meta: "8 to 15",
              body: <p>Kid-sized machines and a coach on site. Mon to Fri 4 to 8 PM, Sat 9 AM to 3 PM.</p>,
            },
          ]}
        />
      </Section>
      <Section
        title="The Treehouse."
        tone="night"
        photo={{ src: nursery, alt: "Children drawing at a table with a caregiver", position: "60% 50%" }}
      >
        <Facts
          items={[
            ["Mon to Thu", "8 AM to 8 PM"],
            ["Friday", "8 AM to 6 PM"],
            ["Saturday", "From 8 AM. Call for closing time"],
            ["Drop-in", "$5 first child, $3 each extra, 2 hours"],
            ["Regulars", "$20 every two weeks, up to 2 hours a day"],
          ]}
        />
      </Section>
      <Section
        title="Birthdays, handled."
        tone="day"
        flip
        photo={{ src: splashPad, alt: "Children running through the splash pad rings", position: "40% 60%" }}
      >
        <Facts
          items={[
            ["Kids", "2 hours, up to 10 guests"],
            ["Members", "$99"],
            ["Non-members", "$149"],
            ["Extra guest", "$10 each"],
            ["Book", <a key="call" href={club.phoneHref}>{club.phone}</a>],
          ]}
        />
      </Section>
      <TrialBand title="Bring everyone." />
    </>
  );
}
