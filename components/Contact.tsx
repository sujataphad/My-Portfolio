const links = [
  {
    label: "Email",
    value: "phadsujata2968@gmail.com",
    href: "mailto:phadsujata2968@gmail.com",
    external: false,
  },
  {
    label: "GitHub",
    value: "github.com/sujataphad",
    href: "https://github.com/sujataphad",
    external: true,
  },
  {
    label: "LinkedIn",
    value: "in/sujataphad2915",
    href: "https://www.linkedin.com/in/sujataphad2915/",
    external: true,
  },
];

const CURRENT_YEAR = new Date().getFullYear();

export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-cream px-6 pb-12 pt-24 md:px-16"
    >
      <div className="mx-auto max-w-5xl">
        {/* Soft frosted contact card */}
        <div className="relative overflow-hidden rounded-[28px] border border-white/60 bg-white/40 p-8 text-center shadow-[0_18px_40px_-15px_rgba(92,70,58,0.14)] backdrop-blur-sm md:p-14">
          {/* Subtle decorative corner sparkles */}
          <span
            aria-hidden
            className="pointer-events-none absolute left-6 top-6 text-sm text-mauve/40"
          >
            ✦
          </span>
          <span
            aria-hidden
            className="pointer-events-none absolute bottom-6 right-6 text-sm text-mauve/40"
          >
            ✦
          </span>

          {/* Matching eyebrow */}
          <div className="mb-4 inline-flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-mauve/40" aria-hidden />
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage-dark">
              Get In Touch
            </p>
            <span className="h-px w-8 bg-mauve/40" aria-hidden />
          </div>

          <h2 className="mb-4 font-serif text-5xl font-light tracking-tight md:text-6xl">
            Let’s build something <em className="text-deep-mauve">together</em>
          </h2>

          <p className="mx-auto mb-10 max-w-lg font-light leading-relaxed text-text-mid/90">
            I’m currently open to Software Engineering &amp; Full-Stack
            internship opportunities in Pune or remote. Feel free to reach out!
          </p>

          {/* Primary Email CTA */}
          <div className="mb-10">
            <a
              href="mailto:phadsujata2968@gmail.com"
              className="group inline-flex items-center gap-2 rounded-full bg-deep-mauve px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-cream shadow-[0_10px_25px_-10px_rgba(92,70,58,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-deep-mauve/90"
            >
              <span>Say Hello</span>
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              >
                →
              </span>
            </a>
          </div>

          {/* 3 Mini Contact Cards */}
          <div className="grid gap-4 text-left sm:grid-cols-3">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="group rounded-2xl border border-mauve/20 bg-cream/70 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-deep-mauve/40 hover:bg-cream"
              >
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-mauve">
                    {link.label}
                  </p>
                  <span
                    aria-hidden
                    className="text-xs text-mauve/60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-deep-mauve"
                  >
                    ↗
                  </span>
                </div>
                <p className="mt-2 truncate text-sm font-light text-deep-mauve">
                  {link.value}
                </p>
              </a>
            ))}
          </div>
        </div>

        {/* Clean Editorial Footer */}
        <footer className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-mauve/20 pt-8 text-xs text-text-mid/80 sm:flex-row">
          <div className="flex items-center gap-2">
            <span>© {CURRENT_YEAR} Sujata Phad</span>
          </div>

          <p className="font-light text-text-mid/70">
            <span className="text-mauve/70" aria-hidden>
              🩶
            </span>
          </p>

          <a
            href="#hero"
            className="group inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-mauve transition-colors hover:text-deep-mauve"
          >
            <span>Back to top</span>
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            >
              ↑
            </span>
          </a>
        </footer>
      </div>
    </section>
  );
}