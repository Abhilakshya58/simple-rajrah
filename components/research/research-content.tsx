
import ReactMarkdown from "react-markdown";

type ResearchContentProps = {
  content: string;
};

export default function ResearchContent({
  content,
}: ResearchContentProps) {
  return (
    <main className="research-content">
      <div className="research-content-inner">
        <div className="research-copy">
          <ReactMarkdown
            components={{
              h2: ({ children }) => (
                <h2 className="research-section-heading">
                  {children}
                </h2>
              ),
              p: ({ children }) => (
                <p className="research-entry">{children}</p>
              ),
              em: ({ children }) => <em>{children}</em>,
            }}
          >
            {content}
          </ReactMarkdown>
        </div>

        <aside className="research-gallery">
          <div className="research-gallery-main">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/research1.png"
              alt="Academic research and university life"
              className="research-image"
            />
          </div>

          <div className="research-gallery-bottom">
            <div className="research-gallery-small">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/research2.png"
                alt="Academic conference"
                className="research-image"
              />
            </div>

            <div className="research-gallery-small">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/research3.png"
                alt="University academic environment"
                className="research-image"
              />
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
