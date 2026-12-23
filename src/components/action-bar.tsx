import Link from "next/link";
import { CalendarClock, Phone } from "lucide-react";
import { club } from "@/lib/club";

/** Fixed bar on small screens with the three things visitors come for. */
export function ActionBar() {
  return (
    <div className="actions glass">
      <Link className="button button-primary" href="/free-trial">
        Try it free
      </Link>
      <a className="action" href={club.phoneHref}>
        <Phone aria-hidden="true" size={20} />
        Call
      </a>
      <Link className="action" href="/visit">
        <CalendarClock aria-hidden="true" size={20} />
        Hours
      </Link>
    </div>
  );
}
