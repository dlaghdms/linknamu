import "server-only";
import { links } from "@/data/profile";
import { getDb } from "@/lib/mongodb";

/** 링크 id를 _id로 써서 링크마다 문서를 하나씩 둡니다. */
type ClickDoc = { _id: string; count: number };

function clicks() {
  return getDb().collection<ClickDoc>("clicks");
}

/** 모든 링크의 클릭 수를 쿼리 한 번으로 가져옵니다. 기록이 없는 링크는 0입니다. */
export async function getClickCounts(): Promise<Record<string, number>> {
  const docs = await clicks()
    .find({ _id: { $in: links.map((link) => link.id) } })
    .toArray();
  const counts = new Map(docs.map((doc) => [doc._id, doc.count]));
  return Object.fromEntries(
    links.map((link) => [link.id, counts.get(link.id) ?? 0]),
  );
}

/** 클릭 수를 1 늘리고 늘어난 값을 반환합니다. $inc라서 동시에 눌러도 누락되지 않습니다. */
export async function incrementClick(id: string): Promise<number> {
  const doc = await clicks().findOneAndUpdate(
    { _id: id },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  if (!doc) throw new Error("클릭 수를 저장하지 못했습니다.");
  return doc.count;
}
