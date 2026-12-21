const exploring = [
  "Software engineering fundamentals",
  "Data structures & algorithms",
  "TypeScript",
  "Next.js",
  "DevOps & Cloud Fundamentals",
  "System Design",
];

const coursework = [
  "DSA",
  "DBMS",
  "OOP",
  "Computer Networks",
  "Artificial Neural Networks",
];

export default function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-20 bg-warm-white px-6 py-28 md:px-16"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-12 md:grid-cols-[1.05fr_1fr] lg:gap-16">
        
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-mauve/40" aria-hidden />
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage-dark">
              Academic Background
            </p>
          </div>

          <h2 className="mb-10 font-serif text-5xl font-light tracking-tight md:text-6xl">
            <em className="text-deep-mauve">Education</em>
          </h2>

          <div className="group relative rounded-[24px] border border-mauve/25 bg-mauve/10 p-7 shadow-[0_14px_35px_-18px_rgba(92,70,58,0.14)] backdrop-blur-sm transition-all duration-500 ease-out hover:-translate-y-1 hover:border-mauve/40">
            <span
              aria-hidden
              className="pointer-events-none absolute right-6 top-6 text-xs text-mauve/60 transition-transform duration-500 group-hover:rotate-45"
            >
              ♡
            </span>

           
            <div className="flex items-center gap-3">
              <span className="size-2 rounded-full bg-sage-dark" aria-hidden />
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage-dark">
                2023 – 2027
              </p>
            </div>

            <div className="mt-4 border-l border-mauve/30 pl-5">
              <h3 className="font-serif text-2xl font-normal text-deep-mauve md:text-3xl">
                B.Tech, AI &amp; Data Science
              </h3>
              <p className="mt-1.5 font-light text-text-mid">
                Shree Ramchandra College of Engineering, Lonikand
              </p>

             
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/70 bg-cream/85 px-3.5 py-1 text-xs font-medium text-deep-mauve">
                <span className="size-1.5 rounded-full bg-mauve/70" aria-hidden />
                <span>CGPA: 8.19 / 10</span>
              </div>

             
              <div className="mt-6 border-t border-mauve/15 pt-5">
                <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.18em] text-mauve">
                  Relevant Coursework
                </p>
                <ul className="flex flex-wrap gap-2">
                  {coursework.map((course) => (
                    <li
                      key={course}
                      className="rounded-full border border-white/70 bg-cream/80 px-3.5 py-1 text-xs font-light text-text-mid"
                    >
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-sage-dark/40" aria-hidden />
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage-dark">
              Growth &amp; Focus
            </p>
          </div>

          <h2 className="mb-10 font-serif text-5xl font-light tracking-tight md:text-6xl">
            Currently <em className="text-deep-mauve">exploring</em>
          </h2>

          <ul className="overflow-hidden rounded-[24px] border border-sage-dark/20 bg-sage-dark/5 shadow-[0_14px_35px_-18px_rgba(92,70,58,0.12)] backdrop-blur-sm">
            {exploring.map((item, index) => (
              <li
                key={item}
                className="group flex items-center justify-between border-b border-sage-dark/15 px-6 py-4 transition-colors duration-300 last:border-b-0 hover:bg-cream/60"
              >
                <div className="flex items-center gap-4">
                  <span className="font-serif text-sm text-sage-dark/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-light text-text-mid transition-colors duration-300 group-hover:text-deep-mauve">
                    {item}
                  </span>
                </div>
                <span
                  aria-hidden
                  className="text-xs text-mauve/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-deep-mauve"
                >
                  ♡
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      
    </section>
  );
}