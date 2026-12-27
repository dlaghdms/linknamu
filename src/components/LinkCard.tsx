import type { LinkItem } from "@/data/profile";

type LinkCardProps = Pick<LinkItem, "title" | "url">;

export default function LinkCard({ title, url }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-16 w-full items-center justify-center rounded-3xl border border-white/70 bg-white/45 px-6 py-5 text-center font-semibold tracking-tight shadow-glass backdrop-blur-xl transition duration-300 ease-out hover:bg-white/65 hover:shadow-glass-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none"
    >
      {title}
    </a>
  );
}
