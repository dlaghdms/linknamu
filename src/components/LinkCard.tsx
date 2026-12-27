import type { LinkItem } from "@/data/profile";

type LinkCardProps = Pick<LinkItem, "title" | "url">;

export default function LinkCard({ title, url }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-16 w-full items-center justify-center rounded-2xl border border-zinc-300 bg-white px-6 py-4 text-center font-medium transition-colors hover:border-emerald-600 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-emerald-500 dark:hover:bg-emerald-950"
    >
      {title}
    </a>
  );
}
