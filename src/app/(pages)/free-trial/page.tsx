import type { Metadata } from "next";
import { TrialForm } from "@/components/trial-form";
import { club } from "@/lib/club";

export const metadata: Metadata = {
  title: "Free trial",
  description: "Try Club Apple in Idaho Falls for free: the weight floor, the pools and the classes.",
};

export default function FreeTrial() {
  return (
    <section className="trial" data-tone="night">
      <div className="trial-copy">
        <h1>Try it free.</h1>
        <p>
          Weights, pools, classes, sauna. Tell us how to reach you, or call{" "}
          <a className="text-link" href={club.phoneHref}>
            {club.phone}
          </a>
          .
        </p>
      </div>
      <TrialForm />
    </section>
  );
}
