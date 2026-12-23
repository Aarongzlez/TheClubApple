import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLink, Facts, Section } from "@/components/page";
import { external } from "@/lib/club";
import appServices from "../../../../public/images/app-services.png";
import appWelcome from "../../../../public/images/app-welcome.png";

export const metadata: Metadata = {
  title: "The app",
  description: "Book classes, courts and training from the Club Apple app. Free for iPhone and Android.",
};

export default function AppPage() {
  return (
    <>
      <section className="app-band app-band-page" data-tone="day">
        <div className="scene-copy">
          <h1>The club in your pocket.</h1>
          <p>Free for members, on iPhone and Android.</p>
          <div className="button-row">
            <a className="button button-solid" href={external.appStore}>
              App Store
            </a>
            <a className="button button-secondary" href={external.googlePlay}>
              Google Play
            </a>
          </div>
        </div>
        <div className="phones">
          <Image src={appWelcome} alt="Welcome screen of the Club Apple app" sizes="260px" />
          <Image
            src={appServices}
            alt="App menu with training, group exercise, aquatics, tennis and more"
            sizes="260px"
          />
        </div>
      </section>
      <Section title="What it does." tone="night">
        <Facts
          items={[
            ["Book", "Classes, courts and training"],
            ["Track", "Your fitness goals"],
            ["Earn", "Points every time you come in"],
            ["Refer", "Friends, for more points"],
          ]}
        />
      </Section>
      <Section
        title="Points for showing up."
        tone="day"
        intro="Join Member Rewards and collect points for visits, referrals and your birthday. Spend them on club services, gear and hotel discounts."
      >
        <ArrowLink href={external.rewards}>Join Member Rewards</ArrowLink>
        <ArrowLink href={external.rewardsLogin}>Redeem points</ArrowLink>
      </Section>
    </>
  );
}
