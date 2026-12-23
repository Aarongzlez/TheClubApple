import type { Metadata } from "next";
import { Accordion, ArrowLink, Facts, PageHero, Section, TrialBand } from "@/components/page";
import { club, external } from "@/lib/club";
import gymnasium from "../../../../public/images/gymnasium.jpg";
import pickleball from "../../../../public/images/pickleball.jpg";
import tennis from "../../../../public/images/tennis.jpg";

export const metadata: Metadata = {
  title: "Courts & leagues",
  description: "Indoor tennis, pickleball, racquetball, basketball and volleyball in Idaho Falls. Drop-in play and leagues.",
};

export default function Courts() {
  return (
    <>
      <PageHero
        title="Game on."
        lead="Five sports under two roofs. Snow is not an excuse."
        photo={{ src: tennis, alt: "The indoor tennis courts, lit and empty", position: "60% 50%" }}
      />
      <Section title="Pick your game." tone="night">
        <Accordion
          name="sports"
          items={[
            {
              title: "Tennis",
              meta: "5 indoor courts",
              body: (
                <p>
                  The only multi-court indoor tennis facility in Idaho Falls. Lessons, leagues and a busy junior program.
                  Members and non-members can book.
                </p>
              ),
            },
            {
              title: "Pickleball",
              meta: "Drop in",
              body: (
                <p>
                  Free for members in the gymnasium, Mon, Wed and Fri, 1 to 3 PM. At the tennis facility, Tue and Thu, 2 to
                  4 PM, with a court fee.
                </p>
              ),
            },
            {
              title: "Racquetball",
              meta: "2 courts",
              body: <p>Leagues in spring, fall and winter, and a members&rsquo; challenge night every Wednesday.</p>,
            },
            {
              title: "Basketball",
              meta: "6 hoops",
              body: <p>There is a pickup game most nights. Men&rsquo;s leagues through the year, plus youth camps and clinics.</p>,
            },
            {
              title: "Volleyball",
              meta: "Drop in",
              body: <p>Most Wednesdays, 7 to 10 PM, for members. Women&rsquo;s and co-ed leagues run through the year.</p>,
            },
          ]}
        />
      </Section>
      <Section
        title="The gymnasium."
        tone="night"
        intro="Basketball, volleyball, pickleball and a walking track, at the main club."
        photo={{ src: gymnasium, alt: "The empty gymnasium with polished wood floor", position: "50% 60%" }}
      >
        <ArrowLink href={external.gymSchedule}>Gym schedule</ArrowLink>
      </Section>
      <Section
        title="The tennis building."
        tone="day"
        flip
        intro="Tennis has its own address. Check it before you drive."
        photo={{ src: pickleball, alt: "Pickleball games on the blue indoor courts", position: "40% 70%" }}
      >
        <Facts
          items={[
            ["Where", <a key="map" href={club.tennisMap}>{club.tennisAddress}</a>],
            ["Book", <a key="call" href={club.tennisPhoneHref}>{club.tennisPhone}</a>],
            ["Hours", "Call for today's court hours"],
          ]}
        />
      </Section>
      <TrialBand title="Your serve." />
    </>
  );
}
