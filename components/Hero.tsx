import Image from "next/image";

const cards = [
  { src: "/hero/1.png", style: "left-0 top-0 h-[196px] w-[49%]", delay: "350ms" },
  { src: "/hero/2.png", style: "right-0 top-8 h-[196px] w-[49%]", delay: "450ms" },
  { src: "/hero/3.png", style: "left-0 bottom-8 h-[196px] w-[49%]", delay: "550ms" },
  { src: "/hero/4.png", style: "right-0 bottom-0 h-[196px] w-[49%]", delay: "650ms" },
];

export type HeroData = {
  statusText?: string | null;
  showStatusDot?: boolean | null;
  bio?: string | null;
  collageCaption?: string | null;
  collageImages?: readonly (string | null)[] | null;
} | null;

export default function Hero({ data }: { data?: HeroData }) {
  const statusText = data?.statusText || "Open to internships";
  const showStatusDot = data?.showStatusDot ?? true;
  const bio =
    data?.bio ||
    "Full-stack developer building practical web applications with React, Next.js and Node.js.";
  const collageCaption = data?.collageCaption || "Selected Work · 2025—26";

  const uploadedImages = (data?.collageImages ?? []).filter(
    (img): img is string => Boolean(img)
  );
  const images = uploadedImages.length
    ? uploadedImages
    : cards.map((c) => c.src);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-[radial-gradient(ellipse_at_20%_40%,var(--color-champagne),transparent_55%),radial-gradient(ellipse_at_80%_80%,var(--color-blush),transparent_55%)] px-6 pt-24 md:px-16"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-[1fr_1.15fr] lg:gap-12">
        <div>
          <div
            style={{ animationDelay: "0ms" }}
            className="mb-6 inline-flex animate-[fadeUp_0.7s_ease-out_both] items-center gap-2 rounded-full border border-sage-dark/20 bg-cream/60 px-3.5 py-1.5 backdrop-blur-sm"
          >
            {showStatusDot && (
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-sage-dark/60 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-sage-dark" />
              </span>
            )}
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage-dark">
              {statusText}
            </p>
          </div>

          <h1
            style={{ animationDelay: "100ms" }}
            className="mb-5 animate-[fadeUp_0.7s_ease-out_both] font-serif text-6xl font-light leading-[0.95] tracking-tight md:text-8xl"
          >
            Sujata
            <br />
            <em className="text-deep-mauve">Phad</em>
          </h1>

          <p
            style={{ animationDelay: "200ms" }}
            className="mb-10 max-w-sm animate-[fadeUp_0.7s_ease-out_both] font-light leading-relaxed text-text-mid/90"
          >
            {bio}
          </p>

          <div
            style={{ animationDelay: "300ms" }}
            className="flex animate-[fadeUp_0.7s_ease-out_both] flex-wrap items-center gap-4 text-[11px] font-medium uppercase tracking-[0.18em]"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-deep-mauve px-8 py-3.5 text-cream shadow-[0_10px_25px_-10px_rgba(92,70,58,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-deep-mauve/90"
            >
              <span>View My Work</span>
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </a>

            <a
              href="#contact"
              className="rounded-full border border-mauve/30 bg-cream/40 px-8 py-3.5 text-text-mid backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-deep-mauve/40 hover:bg-cream/80 hover:text-deep-mauve"
            >
              Say Hello
            </a>
          </div>
        </div>

        <div className="relative ml-auto h-[440px] w-full max-w-[490px] max-md:hidden">
          <div
            aria-hidden
            style={{ animationDelay: "400ms" }}
            className="pointer-events-none absolute -left-24 top-1/2 hidden -translate-y-1/2 animate-[fadeUp_0.8s_ease-out_both] items-center gap-3 xl:flex"
          >
            <span className="h-px w-12 bg-mauve/40" />
            <span className="text-[10px] text-mauve/60">✦</span>
          </div>

          <div
            aria-hidden
            className="pointer-events-none absolute -inset-6 rounded-full border border-mauve/45"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 text-sm text-mauve/70"
          >
            ✦
          </span>

          <div className="absolute -bottom-8 left-2 text-[10px] font-medium uppercase tracking-[0.22em] text-text-mid/60">
            {collageCaption}
          </div>

          {images.slice(0, 4).map((src, i) => {
            const card = cards[i];
            return (
              <div
                key={`${src}-${i}`}
                style={{ animationDelay: card.delay }}
                className={`group absolute animate-[fadeUp_0.8s_ease-out_both] rounded-3xl border border-white/40 bg-white/20 p-1.5 shadow-[0_18px_40px_-15px_rgba(92,70,58,0.18)] backdrop-blur-sm transition-all duration-500 ease-out hover:z-10 hover:-translate-y-1.5 hover:scale-[1.03] hover:shadow-[0_24px_48px_-14px_rgba(92,70,58,0.28)] ${card.style}`}
              >
                <div className="relative size-full overflow-hidden rounded-[20px] bg-[#0f0f11]">
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="256px"
                    className="object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
