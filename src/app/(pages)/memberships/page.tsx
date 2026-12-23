import type { Metadata } from "next";
import Link from "next/link";
import { MembershipPicker } from "@/components/membership-picker";
import { Accordion, ArrowLink, Facts, PageHero, Section, TrialBand } from "@/components/page";
import { club } from "@/lib/club";
import squat from "../../../../public/images/squat.jpg";

export const metadata: Metadata = {
  title: "Memberships",
  description: "Memberships from $17.50 a week at Club Apple in Idaho Falls. Single, couple, family, student and more.",
};

export default function Memberships() {
  return (
    <>
      <PageHero
        title="One club. All of it."
        lead="Memberships start at $17.50 a week. Classes, pools, courts and tanning are part of the deal."
        photo={{ src: squat, alt: "A member mid-squat at the rack", position: "50% 30%" }}
      />
      <Section title="Find yours." tone="night">
        <MembershipPicker>
          <Link className="button button-primary" href="/free-trial">
            Try it free first
          </Link>
        </MembershipPicker>
      </Section>
      <Section title="What you get." tone="day" intro="Included with membership.">
        <Facts
          items={[
            ["Classes", "500+ a month, on land and in the water"],
            ["Pools", "Lap pool, therapy pool and the outdoor pool in season"],
            ["Courts", "Gymnasium and drop-in play"],
            ["Recovery", "Sauna, steam room and hot tubs"],
            ["Extras", "Towel service and tanning"],
            ["To start", "Your choice of 2 introductory training sessions"],
          ]}
        />
      </Section>
      <Section title="Good questions." tone="night">
        <Accordion
          name="membership-faq"
          items={[
            {
              title: "Can my health plan pay for it?",
              body: (
                <>
                  <p>It might. We accept Silver&amp;Fit (Blue Cross) and Renew Active (UnitedHealthcare).</p>
                  <ArrowLink href="/programs/senior-fitness">Senior fitness</ArrowLink>
                </>
              ),
            },
            {
              title: "What if money is tight?",
              body: <p>Ask about MAPS, our membership assistance plans. Our coordinators will talk it through with you.</p>,
            },
            {
              title: "Is child care included?",
              body: <p>It is an add-on: $20 every two weeks for up to 2 hours a day, or $5 a visit for the first child and $3 for each one after.</p>,
            },
            {
              title: "Can I see the club first?",
              body: (
                <p>
                  Please do. Call <a href={club.phoneHref}>{club.phone}</a> for a tour, or start with a free trial.
                </p>
              ),
            },
          ]}
        />
      </Section>
      <TrialBand title="Try it first." />
    </>
  );
}
