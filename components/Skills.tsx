import { skillGroups } from "@/data/skills";

const cardTones = [
  {
    card: "bg-mauve/10 border-mauve/25 hover:border-mauve/45",
    title: "text-deep-mauve",
    index: "text-mauve",
    sparkle: "text-mauve/70",
    pillHover: "hover:bg-deep-mauve hover:text-cream hover:border-deep-mauve",
  },
  {
    card: "bg-sage-dark/10 border-sage-dark/20 hover:border-sage-dark/40",
    title: "text-sage-dark",
    index: "text-sage-dark/70",
    sparkle: "text-sage-dark/60",
    pillHover: "hover:bg-sage-dark hover:text-cream hover:border-sage-dark",
  },
  {
    card: "bg-blush/35 border-mauve/20 hover:border-mauve/40",
    title: "text-deep-mauve",
    index: "text-mauve/80",
    sparkle: "text-mauve/60",
    pillHover: "hover:bg-deep-mauve hover:text-cream hover:border-deep-mauve",
  },
  {
    card: "bg-champagne/45 border-mauve/20 hover:border-mauve/40",
    title: "text-deep-mauve",
    index: "text-mauve/80",
    sparkle: "text-mauve/60",
    pillHover: "hover:bg-deep-mauve hover:text-cream hover:border-deep-mauve",
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-28 md:px-16"
    >
      
      <div className="mb-14 text-center">
        <div className="mb-4 inline-flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-mauve/40" aria-hidden />
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage-dark">
            Toolkit & Stack
          </p>
          <span className="h-px w-8 bg-mauve/40" aria-hidden />
        </div>

        <h2 className="font-serif text-5xl font-light tracking-tight md:text-6xl">
          Tech <em className="text-deep-mauve">Skills</em>
        </h2>
      </div>

      
      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group, index) => {
          const tone = cardTones[index % cardTones.length];
          const isOddLast =
            skillGroups.length % 2 !== 0 && index === skillGroups.length - 1;

          return (
            <div
              key={group.title}
              className={`group rounded-[24px] border p-7 shadow-[0_14px_35px_-18px_rgba(92,70,58,0.12)] backdrop-blur-sm transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_20px_42px_-16px_rgba(92,70,58,0.2)] ${tone.card} ${
                isOddLast ? "md:col-span-2" : ""
              }`}
            >
              <div className="mb-5 flex items-center justify-between border-b border-mauve/15 pb-3.5">
                <div className="flex items-baseline gap-3">
                  <span className={`font-serif text-sm ${tone.index}`}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className={`font-serif text-2xl font-normal ${tone.title}`}>
                    {group.title}
                  </h3>
                </div>
                <span
                  aria-hidden
                  className={`text-xs transition-transform duration-500 ease-out group-hover:rotate-45 ${tone.sparkle}`}
                >
                ♡ 
                </span>
              </div>

             
              <ul className="flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className={`rounded-full border border-white/70 bg-cream/85 px-4 py-1.5 text-sm font-light text-text-mid transition-all duration-300 hover:-translate-y-0.5 ${tone.pillHover}`}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}