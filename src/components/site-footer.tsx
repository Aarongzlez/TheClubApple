import Link from "next/link";
import { Logo } from "@/components/logo";
import { club, external, moreItems, navItems } from "@/lib/club";

export function SiteFooter() {
  return (
    <footer className="footer" data-scene="after" data-tone="night">
      <div className="footer-top">
        <Link href="/" aria-label="Club Apple, home">
          <Logo />
        </Link>
        <address>
          <a href={club.map}>{club.address}</a>
          <a href={club.phoneHref}>{club.phone}</a>
        </address>
        <p>
          Mon 4:30 AM straight through to Sat 10 PM.
          <br />
          Sun 11 AM to 7 PM.
        </p>
      </div>
      <nav aria-label="Footer">
        <ul className="footer-links">
          {[...navItems, ...moreItems].map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
          <li>
            <a href={external.login}>Member login</a>
          </li>
          <li>
            <a href={external.instagram}>Instagram</a>
          </li>
          <li>
            <a href={external.facebook}>Facebook</a>
          </li>
          <li>
            <a href={external.careers}>Careers</a>
          </li>
          <li>
            <a href={external.privacy}>Privacy</a>
          </li>
        </ul>
      </nav>
    </footer>
  );
}
