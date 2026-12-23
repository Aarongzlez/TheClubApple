import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { ArrowLink, PageHero, Section, TrialBand } from "@/components/page";
import { external } from "@/lib/club";
import yoga from "../../../../public/images/poolside-yoga.jpg";

export const metadata: Metadata = {
  title: "Journal",
  description: "Training, recovery and club news from Club Apple in Idaho Falls.",
};

// The posts stay on the current site until the blog moves to the CMS.
const posts = [
  { slug: "how-to-choose-the-best-gym-in-idaho-falls-for-your-fitness-and-lifestyle-goals", title: "How to choose the best gym in Idaho Falls", date: "March 17, 2026" },
  { slug: "beyond-the-gym-idaho-falls-events-and-health-workshops-at-club-apple", title: "Beyond the gym: events and health workshops", date: "February 19, 2026" },
  { slug: "how-club-apple-supports-members-new-to-fitness-in-idaho-falls", title: "New to fitness? How we help you start", date: "December 5, 2025" },
  { slug: "breathe-better-move-better-the-role-of-breathwork-in-fitness", title: "Breathe better, move better", date: "November 3, 2025" },
  { slug: "recover-smarter-club-apples-recovery-tools-and-resources", title: "Recover smarter", date: "September 23, 2025" },
  { slug: "weight-training-for-beginners-a-safe-start-at-club-apple", title: "Weight training for beginners", date: "August 15, 2025" },
];

export default function Journal() {
  return (
    <>
      <PageHero
        title="Read between sets."
        lead="Training, recovery and what's on at the club."
        photo={{ src: yoga, alt: "A yoga class balancing beside the outdoor pool", position: "50% 50%" }}
      />
      <Section title="Latest." tone="day">
        <ul className="row-links">
          {posts.map((post) => (
            <li key={post.slug}>
              <a href={`${external.blog}/${post.slug}`}>
                <strong>{post.title}</strong>
                <span>{post.date}</span>
                <ArrowRight aria-hidden="true" size={20} />
              </a>
            </li>
          ))}
        </ul>
        <ArrowLink href={external.blog}>All posts</ArrowLink>
      </Section>
      <TrialBand />
    </>
  );
}
