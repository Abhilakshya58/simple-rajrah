
import Image from "next/image";
import Link from "next/link";

const sections = [
  {
    title: "About",
    href: "/about",
    image: "/images/about1.png",
    color: "#C9B45E",
    imageAlt: "About Simple Rajrah",
  },
  {
    title: "Research",
    href: "/research",
    image: "/images/research-1.png",
    color: "#AAB8A1",
    imageAlt: "Research",
  },
  {
    title: "Teaching",
    href: "/teaching",
    image: "/images/teaching.png",
    color: "#C8A991",
    imageAlt: "Teaching",
  },
  {
    title: "Initiatives",
    href: "/initiatives",
    image: "/images/initiatives.png",
    color: "#A9B5C5",
    imageAlt: "Initiatives",
  },
];

export default function SectionCards() {
  return (
    <section className="section-cards" aria-label="Explore portfolio">
      <div className="section-cards-grid">
        {sections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="section-card"
            style={{ "--card-color": section.color } as React.CSSProperties}
          >
            <div className="section-card-image">
              <Image
                src={section.image}
                alt={section.imageAlt}
                fill
                sizes="(max-width: 600px) 100vw, 50vw"
                className="section-card-photo"
              />

              <span className="section-card-title">
                {section.title}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
