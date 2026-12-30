import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

import Link from "next/link";

import { siteConfig } from "@/config/site";
import { localePath } from "@/lib/navigation";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function Footer({ locale, dict }: FooterProps) {
  const elsewhere = [
    { href: siteConfig.links.linkedin, label: "LinkedIn" },
    { href: siteConfig.links.github, label: "GitHub" },
    { href: siteConfig.links.lattes, label: "Lattes" },
    { href: siteConfig.links.repo, label: dict.footer.sourceCode },
    ...(siteConfig.showResume
      ? [{ href: siteConfig.resume[locale], label: dict.footer.resume }]
      : []),
  ];

  return (
    <footer className="footer">
      <div aria-hidden="true" className="drawings" />
      <div className="container">
        <div className="columns">
          <div>
            <h2>{siteConfig.shortName}</h2>
            <p>{dict.footer.text}</p>
            <a className="email" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
          </div>
          <nav aria-label={dict.footer.navLabel}>
            <h3>{dict.footer.sections}</h3>
            <ul>
              {siteConfig.navItems.map((item) => (
                <li key={item.key}>
                  <Link href={localePath(locale, item.href)}>
                    {dict.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h3>{dict.footer.elsewhere}</h3>
            <ul>
              {elsewhere.map(({ href, label }) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="bottom">
          <p>
            © {new Date().getFullYear()} {siteConfig.shortName}
          </p>
          {/* Crédito exigido pela licença ODbL dos mapas. */}
          <p>
            {dict.footer.maps}{" "}
            <a href="https://www.openstreetmap.org/copyright">
              © OpenStreetMap contributors
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
