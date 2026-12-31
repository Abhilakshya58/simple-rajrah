
import Image from "next/image";

export default function ResearchBanner() {
  return (
    <section className="research-banner">
      <Image
        src="/images/research-banner.png"
        alt="Women's Coronation Procession, 1911"
        fill
        priority
        sizes="100vw"
        className="research-banner-image"
      />

      <div className="research-banner-overlay" />
    </section>
  );
}
