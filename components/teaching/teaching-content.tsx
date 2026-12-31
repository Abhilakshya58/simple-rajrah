
import Image from "next/image";
import ReactMarkdown from "react-markdown";

type TeachingContentProps = {
  content: string;
};

const courseImages = [
  {
    src: "/images/teaching-1.png",
    alt: "Political philosophy and academic thought",
  },
  {
    src: "/images/teaching-2.png",
    alt: "Women participating in a feminist movement",
  },
  {
    src: "/images/teaching-3.png",
    alt: "Political debate and democratic participation",
  },
  {
    src: "/images/teaching-4.png",
    alt: "Political protest and social change",
  },
];

export default function TeachingContent({
  content,
}: TeachingContentProps) {
  const cleanContent = content.replace(/^\uFEFF/, "").trim();

  const sections = cleanContent.split(/^## /m);

  const introduction = sections[0];

  const courses = sections.slice(1).map((section) => {
    const [heading, ...paragraphs] = section.trim().split("\n");

    return {
      title: heading.trim(),
      description: paragraphs.join("\n").trim(),
    };
  });

  return (
    <main className="teaching-content">
      {/* Introduction */}
      <section className="teaching-intro">
        <div className="teaching-intro-inner">
          <ReactMarkdown>{introduction}</ReactMarkdown>
        </div>
      </section>

      {/* Courses */}
      <div className="teaching-courses">
        {courses.map((course, index) => {
          const image = courseImages[index];
          const imageOnLeft = index % 2 === 0;

          return (
            <section
              key={course.title}
              className={`teaching-course ${
                imageOnLeft ? "image-left" : "image-right"
              }`}
            >
              <div className="teaching-course-layout">
                <div className="teaching-course-image">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={900}
                    height={1100}
                    sizes="(max-width: 900px) 100vw, 42vw"
                  />
                </div>

                <div className="teaching-course-details">
                  <p className="teaching-course-number">
                    {String(index + 1).padStart(2, "0")} —{" "}
                    {index === 0
                      ? "POSTGRADUATE COURSE"
                      : "UNDERGRADUATE COURSE"}
                  </p>

                  <h2>{course.title}</h2>

                  <div className="teaching-course-description">
                    <ReactMarkdown>{course.description}</ReactMarkdown>
                  </div>

                  
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
