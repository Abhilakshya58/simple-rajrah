
import Image from "next/image";

export default function TeachingBanner() {
  return (
    <section className="teaching-banner">
      <Image
        src="/images/teaching-banner.png"
        alt="Women's political activism and collective movements"
        fill
        priority
        sizes="100vw"
        className="teaching-banner-image"
      />

      <div className="teaching-banner-overlay" />
    </section>
  );
}
