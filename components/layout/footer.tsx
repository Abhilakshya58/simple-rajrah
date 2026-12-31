
import Link from "next/link";
import { Mail } from "lucide-react";
import { SiInstagram } from "@icons-pack/react-simple-icons";

const navigationLinks = [
  { label: "About", href: "/about" },
  { label: "Research", href: "/research" },
  { label: "Teaching", href: "/teaching" },
  { label: "Initiatives", href: "/initiatives" },
  { label: "Resume", href: "/resume" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link href="/">Simple Rajrah</Link>
        </div>

        <div className="footer-column">
          <h2>Explore</h2>

          <nav aria-label="Footer navigation">
            {navigationLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="footer-column">
          <h2>Connect</h2>

          <div className="footer-socials">
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <span>LinkedIn</span>
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <SiInstagram size={17} />
              <span>Instagram</span>
            </a>

            <a href="mailto:" aria-label="Email">
              <Mail size={17} strokeWidth={1.6} />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Simple Rajrah. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
