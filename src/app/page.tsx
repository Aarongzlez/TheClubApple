import Image from "next/image";
import Link from "next/link";
import { DayDial } from "@/components/day-dial";
import { MembershipPicker } from "@/components/membership-picker";
import { ArrowLink } from "@/components/page";
import { club, external } from "@/lib/club";
import appServices from "../../public/images/app-services.png";
import appWelcome from "../../public/images/app-welcome.png";
import indoorPool from "../../public/images/indoor-pool.jpg";
import nursery from "../../public/images/nursery.jpg";
import pilates from "../../public/images/pilates.jpg";
import poolDay from "../../public/images/pool-day.jpg";
import sauna from "../../public/images/sauna.jpg";
import strengthFloor from "../../public/images/strength-floor.jpg";
import swimKids from "../../public/images/swim-kids.jpg";
import taekwondo from "../../public/images/taekwondo.jpg";
import tennis from "../../public/images/tennis.jpg";
import treadmill from "../../public/images/treadmill.jpg";
import youthBoxing from "../../public/images/youth-boxing.jpg";

const youth = [
  {
    href: "/family",
    src: swimKids,
    alt: "Two girls smiling at the edge of the pool",
    position: "24% 45%",
    name: "Swim",
    detail: "Lessons and the Sharks team",
  },
  {
    href: "/programs/taekwondo",
    src: taekwondo,
    alt: "Students sparring in a taekwondo class",
    position: "50% 45%",
    name: "Taekwondo",
    detail: "From age 4",
  },
  {
    href: "/family",
    src: youthBoxing,
    alt: "A girl training on a punching bag",
    position: "70% 40%",
    name: "Youth studio",
    detail: "Ages 8 to 15",
  },
];

function SceneTime({ time, label, period }: { time: string; label: string; period: string }) {
  return (
    <time className="scene-time" dateTime={time}>
      {label}
      <small>{period}</small>
    </time>
  );
}

export default function Home() {
  return (
    <>
      <main id="content">
        <section className="hero" data-tone="night">
          <div className="hero-photo">
            <Image
              src={strengthFloor}
              alt="Members lifting on the strength floor at Club Apple"
              fill
              preload
              sizes="(max-width: 640px) 200vw, 100vw"
              placeholder="blur"
            />
          </div>
          <h1>
            <span className="line">
              <span>Open when</span>
            </span>
            <span className="line">
              <span>you are.</span>
            </span>
          </h1>
          <div className="hero-side">
            <p className="lead">
              Idaho Falls&rsquo; health club since 1986. Weights, water, courts and 500+ classes a month, all in one
              club.
            </p>
            <div className="button-row">
              <Link className="button button-primary" href="/free-trial">
                Try it free
              </Link>
              <a className="button button-secondary" href={club.phoneHref}>
                Call to book a tour
              </a>
            </div>
          </div>
        </section>

        <section id="scene-0430" className="scene dawn" data-scene="0430" data-tone="night" aria-labelledby="dawn-title">
          <SceneTime time="04:30" label="4:30" period="AM" />
          <div className="scene-photo">
            <Image
              src={treadmill}
              alt="Members laughing side by side on the treadmills"
              fill
              sizes="(min-width: 960px) 60vw, 100vw"
              placeholder="blur"
            />
          </div>
          <div className="scene-copy">
            <h2 id="dawn-title">First one in.</h2>
            <p>Doors open Monday at 4:30. With 100+ cardio machines, nobody waits for a treadmill.</p>
            <ArrowLink href="/the-club">See the floor</ArrowLink>
          </div>
        </section>

        <section
          id="scene-0830"
          className="scene morning"
          data-scene="0830"
          data-tone="day"
          aria-labelledby="morning-title"
        >
          <SceneTime time="08:30" label="8:30" period="AM" />
          <div className="scene-photo morning-kids">
            <Image
              src={nursery}
              alt="Children drawing at a table with a caregiver in the Treehouse"
              fill
              sizes="(min-width: 960px) 25vw, 45vw"
              placeholder="blur"
            />
          </div>
          <div className="scene-photo morning-class">
            <Image
              src={pilates}
              alt="Three members chatting on their mats before class"
              fill
              sizes="(min-width: 960px) 40vw, 55vw"
              placeholder="blur"
            />
          </div>
          <div className="scene-copy">
            <h2 id="morning-title">Drop the kids. Take the class.</h2>
            <p>The Treehouse looks after little ones from six weeks old while you train.</p>
            <ArrowLink href="/classes">See classes</ArrowLink>
          </div>
        </section>

        <section id="scene-1200" className="scene noon" data-scene="1200" data-tone="day" aria-labelledby="noon-title">
          <div className="scene-photo">
            <Image
              src={poolDay}
              alt="Members swimming in the outdoor pool on a summer day"
              fill
              sizes="100vw"
              placeholder="blur"
            />
          </div>
          <SceneTime time="12:00" label="12:00" period="PM" />
          <div className="scene-copy">
            <h2 id="noon-title">Laps at lunch.</h2>
            <p>Two indoor pools all year. An outdoor pool and splash pad when Idaho warms up.</p>
            <ArrowLink href="/aquatics">See the pools</ArrowLink>
          </div>
          <div className="scene-photo noon-inset">
            <Image
              src={indoorPool}
              alt="The indoor lap pool under high windows"
              fill
              sizes="(min-width: 960px) 30vw, 1px"
              placeholder="blur"
            />
          </div>
        </section>

        <section
          id="scene-1600"
          className="scene afternoon"
          data-scene="1600"
          data-tone="night"
          aria-labelledby="afternoon-title"
        >
          <SceneTime time="16:00" label="4:00" period="PM" />
          <div className="scene-copy">
            <h2 id="afternoon-title">Their turn.</h2>
            <p>School&rsquo;s out. The pool, the mats and a gym their size are in.</p>
          </div>
          <ul className="youth">
            {youth.map((item) => (
              <li key={item.name}>
                <Link href={item.href}>
                  <span className="youth-photo">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="45vw"
                      placeholder="blur"
                      style={{ objectPosition: item.position }}
                    />
                  </span>
                  <span className="youth-name">{item.name}</span>
                  <span className="youth-detail">{item.detail}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="scene-1900"
          className="scene overlay evening"
          data-scene="1900"
          data-tone="night"
          aria-labelledby="evening-title"
        >
          <div className="scene-photo">
            <Image src={tennis} alt="The blue indoor tennis courts" fill sizes="100vw" placeholder="blur" />
          </div>
          <SceneTime time="19:00" label="7:00" period="PM" />
          <div className="scene-copy">
            <h2 id="evening-title">Winter can&rsquo;t cancel tennis.</h2>
            <p>Five indoor courts, plus pickleball, racquetball, volleyball and pickup basketball.</p>
            <ArrowLink href="/courts">See the courts</ArrowLink>
          </div>
        </section>

        <section
          id="scene-2130"
          className="scene overlay recovery"
          data-scene="2130"
          data-tone="night"
          aria-labelledby="recovery-title"
        >
          <div className="scene-photo">
            <Image src={sauna} alt="Glowing wooden benches in the sauna" fill sizes="100vw" placeholder="blur" />
          </div>
          <div className="scene-copy">
            <SceneTime time="21:30" label="9:30" period="PM" />
            <h2 id="recovery-title">Now do nothing.</h2>
            <p>Sauna, steam room, hot tub. Towels are on us.</p>
            <ArrowLink href="/the-club">Explore the club</ArrowLink>
          </div>
        </section>

        <section className="scene late" data-tone="night" aria-labelledby="late-title">
          <div className="scene-copy">
            <SceneTime time="02:00" label="2:00" period="AM" />
            <h2 id="late-title">Still open.</h2>
            <p>Tuesday through Friday, we never close.</p>
            <ArrowLink href="/memberships">See memberships</ArrowLink>
          </div>
          <MembershipPicker>
            <p>Memberships start at $17.50 a week.</p>
          </MembershipPicker>
        </section>

        <section className="app-band" data-scene="after" data-tone="day" aria-labelledby="app-title">
          <div className="scene-copy">
            <h2 id="app-title">The club in your pocket.</h2>
            <p>Book classes, courts and training. Track your goals. Earn points for showing up.</p>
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
            <Image src={appWelcome} alt="Welcome screen of the Club Apple app" sizes="240px" />
            <Image
              src={appServices}
              alt="App menu with training, group exercise, aquatics, tennis and more"
              sizes="240px"
            />
          </div>
        </section>
      </main>

      <DayDial />
    </>
  );
}
