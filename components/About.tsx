import Image from "next/image";

const defaultHighlights = [
  { label: "Based in", value: "Pune, India" },
  { label: "Focus", value: "Full-Stack & AI/DS" },
  { label: "Graduating", value: "2027 · B.E." },
];

const defaultParagraphs = [
  "Hi, I’m Sujata Phad, a final-year B.E. student specializing in Artificial Intelligence and Data Science, with a strong interest in Software Engineering and Full-Stack Development.",
  "I’ve built ApplyNest, a job and internship tracking platform, and Velora, a full-stack e-commerce application. Through them I’ve gained hands-on experience with frontend development, backend APIs, databases, authentication and complete application workflows.",
  "I’m currently strengthening my software engineering fundamentals, building impactful projects and exploring opportunities to contribute to real-world products.",
];

export type AboutData = {
  image?: string | null;
  paragraphs?: readonly string[] | null;
  highlights?: readonly { label: string; value: string }[] | null;
} | null;

export default function About({ data }: { data?: AboutData }) {
  const image = data?.image || "/about.jpg";
  const paragraphs = data?.paragraphs?.length
    ? data.paragraphs
    : defaultParagraphs;
  const highlights = data?.highlights?.length
    ? data.highlights
    : defaultHighlights;

  return (
    <section
      id="about"
      className="scroll-mt-20 bg-warm-white px-6 py-28 md:px-16"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-[1fr_1.3fr]">
        <div className="relative mx-auto w-full max-w-[380px]">
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-4 -left-4 size-full rounded-[24px] border border-mauve/35"
          />

          <div className="group relative aspect-3/4 rounded-[24px] border border-white/60 bg-white/40 p-2 shadow-[0_18px_40px_-15px_rgba(92,70,58,0.18)] backdrop-blur-sm">
            <div className="relative size-full overflow-hidden rounded-[18px] bg-champagne">
              <Image
                src={image}
                alt="Sujata Phad"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>

        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-mauve/40" aria-hidden />
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage-dark">
              About Me 🩶
            </p>
          </div>

          <h2 className="mb-8 font-serif text-5xl font-light leading-[1.05] tracking-tight md:text-6xl">
            Turning ideas into <em className="text-deep-mauve">working apps</em>
          </h2>

          <div className="space-y-4 border-l border-mauve/30 pl-5 font-light leading-relaxed text-text-mid/90">
            {paragraphs.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-mauve/20 pt-6">
            {highlights.map((item) => (
              <div key={item.label}>
                <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-mauve">
                  {item.label}
                </p>
                <p className="mt-1 font-serif text-lg text-deep-mauve">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}