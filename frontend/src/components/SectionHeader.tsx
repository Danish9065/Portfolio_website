export function SectionHeader({ eyebrow, title, body, as: Heading = "h2" }: { eyebrow?: string; title: string; body?: string; as?: "h1" | "h2" }) {
  return (
    <div className="mb-8 max-w-3xl">
      {eyebrow ? <p className="mb-3 text-sm font-medium uppercase tracking-[0.18em] text-[#D7E2EA]">{eyebrow}</p> : null}
      <Heading className="hero-heading text-balance text-4xl font-black uppercase leading-none tracking-tight md:text-6xl">{title}</Heading>
      {body ? <p className="mt-4 text-base leading-7 text-muted">{body}</p> : null}
    </div>
  );
}
