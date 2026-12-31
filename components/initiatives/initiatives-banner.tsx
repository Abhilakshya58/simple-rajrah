
import Image from "next/image";

export default function InitiativesBanner() {
  return (
    <section className="initiatives-banner">
      <Image
        src="/images/initiatives-banner.png"
        alt="Academic initiatives and collective engagement"
        fill
        priority
        sizes="100vw"
        className="initiatives-banner-image"
      />

      <div className="initiatives-banner-overlay" />
    </section>
  );
}
