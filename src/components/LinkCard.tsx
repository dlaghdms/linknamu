import type { LinkItem } from "@/data/profile";

type LinkCardProps = Pick<LinkItem, "title" | "url"> & {
  count: number;
  onOpen: () => void;
};

export default function LinkCard({ title, url, count, onOpen }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onOpen}
      // 마우스 가운데 버튼으로 새 탭을 열 때는 click 대신 auxclick이 발생합니다.
      onAuxClick={(event) => {
        if (event.button === 1) onOpen();
      }}
      className="grid min-h-16 w-full grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-3xl border border-white/70 bg-white/45 px-6 py-5 text-center font-semibold tracking-tight shadow-glass backdrop-blur-xl transition duration-300 ease-out hover:bg-white/65 hover:shadow-glass-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none"
    >
      <span className="col-start-2">{title}</span>
      <span className="justify-self-end text-xs font-normal whitespace-nowrap text-muted tabular-nums">
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
