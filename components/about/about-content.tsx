
import Image from "next/image";
import ReactMarkdown from "react-markdown";

type AboutContentProps = {
  content: string;
};

export default function AboutContent({ content }: AboutContentProps) {
  return (
    <main className="about-page">
      <section className="about-layout">
        <div className="about-biography">
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>

        <aside className="about-portrait">
          <Image
            src="/images/Simple.jpeg"
            alt="Portrait of Simple Rajrah"
            width={600}
            height={800}
            priority
            sizes="(max-width: 900px) 100vw, 36vw"
          />
        </aside>
      </section>
    </main>
  );
}
