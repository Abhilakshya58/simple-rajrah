
import Image from "next/image";
import ReactMarkdown from "react-markdown";

type InitiativesContentProps = {
  content: string;
};

type Initiative = {
  title: string;
  description: string;
};

export default function InitiativesContent({
  content,
}: InitiativesContentProps) {
  const sections = content
    .replace(/^\uFEFF/, "")
    .trim()
    .split(/^## /m);

  const introduction = sections[0];

  const initiatives: Initiative[] = sections.slice(1).map((section) => {
    const [title, ...body] = section.trim().split("\n");

    return {
      title: title.trim(),
      description: body.join("\n").trim(),
    };
  });

  const imagePaths = [
    "/images/initiatives-care.png",
    "/images/initiatives-public-feelings.png",
    "/images/initiatives-sas.png",
  ];

  const imageDescriptions = [
    "Collaborative Action for Research and Education",
    "Public Feelings Magazine publication poster",
    "Oxford South Asian Society event",
  ];

  return (
    <main className="initiatives-content">
      {/* Introduction */}
      <section className="initiatives-intro">
        <div className="initiatives-intro-inner">
          <ReactMarkdown>{introduction}</ReactMarkdown>
        </div>
      </section>

      {/* First three initiatives */}
      <div className="initiatives-list">
        {initiatives.slice(0, 3).map((initiative, index) => {
          const imageOnLeft = index % 2 === 0;

          return (
            <section
              className={`initiative-section ${
                imageOnLeft ? "initiative-image-left" : "initiative-image-right"
              }`}
              key={initiative.title}
            >
              <div className="initiative-layout">
                <div className="initiative-image">
                  <Image
                    src={imagePaths[index]}
                    alt={imageDescriptions[index]}
                    width={1200}
                    height={800}
                    sizes="(max-width: 900px) 100vw, 45vw"
                  />
                </div>

                <div className="initiative-details">
                  <p className="initiative-number">
                    {String(index + 1).padStart(2, "0")} —{" "}
                    {[
                      "RESEARCH & EDUCATION",
                      "PUBLISHING & PUBLIC ENGAGEMENT",
                      "ACADEMIC & POLITICAL ENGAGEMENT",
                    ][index]}
                  </p>

                  <h2>{initiative.title}</h2>

                  <div className="initiative-description">
                    <ReactMarkdown
                      components={{
                        a: ({ href, children }) => (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {children}
                          </a>
                        ),
                      }}
                    >
                      {initiative.description}
                    </ReactMarkdown>
                  </div>
                </div>
              </div>
            </section>
          );
        })}

        {/* Oxford South Asian Ambedkar Forum */}
        {initiatives[3] && (
          <section className="initiative-section initiative-forum">
            <div className="initiative-forum-heading">
              <p className="initiative-number">
                04 — ACADEMIC & COLLECTIVE ENGAGEMENT
              </p>

              <h2>{initiatives[3].title}</h2>
            </div>

            <div className="initiative-forum-layout">
              <div className="initiative-forum-image">
                <Image
                  src="/images/initiatives-ambedkar-2022.png"
                  alt="Oxford South Asian Ambedkar Forum 2022 conference"
                  width={1200}
                  height={800}
                  sizes="(max-width: 900px) 100vw, 50vw"
                />
              </div>

              <div className="initiative-forum-image">
                <Image
                  src="/images/initiatives-ambedkar-2023.png"
                  alt="Oxford South Asian Ambedkar Forum 2023 conference"
                  width={1200}
                  height={800}
                  sizes="(max-width: 900px) 100vw, 50vw"
                />
              </div>
            </div>

            <div className="initiative-forum-description">
              <ReactMarkdown>
                {initiatives[3].description}
              </ReactMarkdown>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
