"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;

/** 응답 순서가 뒤바뀌어도 클릭 수가 줄어들지 않도록 더 큰 값을 남깁니다. */
function mergeCounts(prev: Counts, next: Counts): Counts {
  const merged = { ...prev };
  for (const [id, count] of Object.entries(next)) {
    merged[id] = Math.max(merged[id] ?? 0, count);
  }
  return merged;
}

export default function LinkList({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<Counts>({});

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/clicks", { cache: "no-store", signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<Counts>;
      })
      .then((next) => setCounts((prev) => mergeCounts(prev, next)))
      .catch((error) => {
        if (!controller.signal.aborted) {
          console.error("클릭 수를 불러오지 못했습니다.", error);
        }
      });
    return () => controller.abort();
  }, []);

  async function recordClick(id: string) {
    try {
      // keepalive: 링크로 이동하면서 페이지가 닫혀도 요청이 끝까지 전송됩니다.
      const res = await fetch(`/api/clicks/${encodeURIComponent(id)}`, {
        method: "POST",
        keepalive: true,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const { count } = (await res.json()) as { count: number };
      setCounts((prev) => mergeCounts(prev, { [id]: count }));
    } catch (error) {
      console.error("클릭 수를 저장하지 못했습니다.", error);
    }
  }

  return (
    <ul className="mt-12 flex flex-col gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            title={link.title}
            url={link.url}
            count={counts[link.id] ?? 0}
            onOpen={() => recordClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
