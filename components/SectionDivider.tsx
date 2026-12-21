export default function SectionDivider({ bg = "bg-cream" }: { bg?: string }) {
  return (
    <div aria-hidden className={`flex items-center justify-center py-2 ${bg}`}>
      <div className="flex w-full max-w-4xl items-center gap-4 px-6">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-mauve/35" />
        <span className="text-xs text-mauve/70">❃</span>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-mauve/35" />
      </div>
    </div>
  );
}