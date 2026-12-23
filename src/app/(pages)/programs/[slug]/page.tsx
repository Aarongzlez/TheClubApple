import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLink, Facts, PageHero, Section, TrialBand } from "@/components/page";
import { club } from "@/lib/club";
import { programs } from "@/lib/programs";

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => programs.find((program) => program.slug === slug);

export function generateStaticParams() {
  return programs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const program = find((await params).slug);
  return program ? { title: program.name, description: `${program.lead} At Club Apple in Idaho Falls.` } : {};
}

export default async function ProgramPage({ params }: Props) {
  const program = find((await params).slug);
  if (!program) notFound();

  return (
    <>
      <PageHero title={program.name} lead={program.lead} photo={program.image} />
      <Section title="The short version." tone="day">
        <Facts items={program.facts} />
        <div className="prose">
          {program.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            Questions or sign-up: <a href={club.phoneHref}>{club.phone}</a>
          </p>
        </div>
        {program.training && <ArrowLink href="/training">All programs</ArrowLink>}
      </Section>
      <TrialBand />
    </>
  );
}
