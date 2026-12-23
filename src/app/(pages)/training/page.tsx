import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Accordion, ArrowLink, PageHero, Section, TrialBand } from "@/components/page";
import { club } from "@/lib/club";
import { programs } from "@/lib/programs";
import dumbbells from "../../../../public/images/dumbbells.jpg";

export const metadata: Metadata = {
  title: "Training & programs",
  description: "Personal training, small groups, Pilates, Rock Steady Boxing and taekwondo at Club Apple in Idaho Falls.",
};

export default function Training() {
  return (
    <>
      <PageHero
        title="Bring a goal."
        lead="We have certified trainers and eight ways to work with them."
        photo={{ src: dumbbells, alt: "A member resting between dumbbell sets", position: "55% 40%" }}
      />
      <Section title="Eight ways in." tone="night">
        <ul className="row-links row-links-tight">
          {programs
            .filter((program) => program.training)
            .map((program) => (
              <li key={program.slug}>
                <Link href={`/programs/${program.slug}`}>
                  <strong>{program.name}</strong>
                  <span>{program.short}</span>
                  <ArrowRight aria-hidden="true" size={20} />
                </Link>
              </li>
            ))}
        </ul>
      </Section>
      <Section title="Not sure which?" tone="day">
        <Accordion
          name="which-program"
          items={[
            {
              title: "I've never lifted",
              body: (
                <>
                  <p>Start one to one. New members choose from two introductory sessions.</p>
                  <ArrowLink href="/programs/personal-training">Personal training</ArrowLink>
                </>
              ),
            },
            {
              title: "I have 30 minutes",
              body: (
                <>
                  <p>Intervals on the wall, or a coach-led XPress session. FitStudio gives everyone two free classes.</p>
                  <ArrowLink href="/programs/fitstudio">FitStudio</ArrowLink>
                </>
              ),
            },
            {
              title: "I'd rather not do this alone",
              body: (
                <>
                  <p>WOW puts you in a small group of women for eight weeks. XPress is a standing group with trainers.</p>
                  <ArrowLink href="/programs/womens-weight-loss">WOW</ArrowLink>
                </>
              ),
            },
            {
              title: "I'm working around something",
              body: (
                <p>
                  Tell us about it first. Call <a href={club.phoneHref}>{club.phone}</a> and we&rsquo;ll match you with a
                  trainer.
                </p>
              ),
            },
          ]}
        />
      </Section>
      <TrialBand title="Meet a trainer." />
    </>
  );
}
