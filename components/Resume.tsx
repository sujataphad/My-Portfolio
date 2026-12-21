const defaultHighlights = [
  { label: "Degree", value: "B.Tech, AI & Data Science · 8.19 CGPA" },
  { label: "Stack", value: "React · Next.js · Node.js · MongoDB · SQL" },
  { label: "Experience", value: "MERN Stack Intern · Codec Technologies" },
  { label: "Featured", value: "ApplyNest · Velora · Heart Disease Risk ML" },
];

export type ResumeData = {
  file?: string | null;
  lastUpdated?: string | null;
  description?: string | null;
  highlights?: readonly { label: string; value: string }[] | null;
} | null;

export default function Resume({ data }: { data?: ResumeData }) {
  const file = data?.file || "/resume.pdf";
  const lastUpdated = data?.lastUpdated || "Updated Dec 2026";
  const description =
    data?.description || "My education, projects and skills on one page.";
  const highlights = data?.highlights?.length
    ? data.highlights
    : defaultHighlights;

  return (
    <section
      id="resume"
      className="scroll-mt-20 bg-warm-white px-6 py-24 md:px-16"
    >
      <div className="mx-auto max-w-5xl rounded-[28px] border border-white/60 bg-white/40 p-8 shadow-[0_18px_40px_-15px_rgba(92,70,58,0.14)] backdrop-blur-sm md:p-12">
        <div className="grid items-center gap-12 md:grid-cols-[1.15fr_1fr]">
          {/* Left: Intro + Action Buttons */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-mauve/40" aria-hidden />
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage-dark">
                Curriculum Vitae
              </p>
            </div>

            <h2 className="mb-4 font-serif text-5xl font-light tracking-tight md:text-6xl">
              My <em className="text-deep-mauve">Resume</em>
            </h2>

            <p className="mb-8 max-w-sm font-light leading-relaxed text-text-mid/90">
              {description}
            </p>

            <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em]">
              <a
                href={file}
                download="Sujata_Phad_Resume.pdf"
                className="group inline-flex items-center gap-2 rounded-full bg-deep-mauve px-7 py-3.5 text-cream shadow-[0_10px_25px_-10px_rgba(92,70,58,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-deep-mauve/90"
              >
                <span>Download Resume</span>
                <span
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                >
                  ↓
                </span>
              </a>

              <a
                href={file}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-mauve/30 bg-cream/60 px-6 py-3.5 text-text-mid transition-all duration-300 hover:-translate-y-0.5 hover:border-deep-mauve/40 hover:bg-cream hover:text-deep-mauve"
              >
                <span>Preview PDF</span>
                <span aria-hidden className="text-[10px]">
                  ↗
                </span>
              </a>
            </div>

            <p className="mt-5 inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-mauve">
              <span aria-hidden>✦</span>
              <span>PDF Format · 1 Page · {lastUpdated}</span>
            </p>
          </div>

          {/* Right: Stylized Mini Paper Preview */}
          <div className="relative mx-auto w-full max-w-[320px]">
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-3 -right-3 size-full rounded-[22px] border border-mauve/30 bg-mauve/5"
            />

            <div className="group relative rounded-[22px] border border-mauve/25 bg-cream p-6 shadow-[0_14px_35px_-18px_rgba(92,70,58,0.2)] transition-transform duration-500 ease-out hover:-translate-y-1 hover:rotate-1">
              <div className="flex items-start justify-between border-b border-mauve/20 pb-4">
                <div>
                  <p className="font-serif text-xl text-deep-mauve">
                    Sujata Phad
                  </p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-sage-dark">
                    Full-Stack &amp; AI/DS
                  </p>
                </div>
                <span aria-hidden className="text-xs text-mauve/60">
                  ✦
                </span>
              </div>

              <dl className="mt-4 space-y-3">
                {highlights.map((item) => (
                  <div key={item.label}>
                    <dt className="text-[9px] font-medium uppercase tracking-[0.18em] text-mauve">
                      {item.label}
                    </dt>
                    <dd className="mt-0.5 text-xs font-light text-text-mid">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div
                className="mt-5 space-y-1.5 border-t border-mauve/15 pt-4"
                aria-hidden
              >
                <div className="h-1.5 w-3/4 rounded-full bg-mauve/15" />
                <div className="h-1.5 w-1/2 rounded-full bg-mauve/10" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}