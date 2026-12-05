import { getEntities } from "./data";
import { anniversariesInYear, sortByPop } from "./anniv";
import { ENTITY_TYPES } from "./types";
import type { Anniversary, EntityType } from "./types";

/** その年に n 周年を迎えるもの（知名度順。企業の設立・上場などの重複は1回に） */
export function milestoneList(year: number, n: number): Anniversary[] {
  const seen = new Set<string>();
  return sortByPop(anniversariesInYear(getEntities(), year).filter((a) => a.n === n)).filter(
    (a) => !seen.has(a.entityId) && !!seen.add(a.entityId),
  );
}

export const typeLabel = (t: EntityType) => (t === "company" ? "上場企業" : ENTITY_TYPES[t]);

/** 「2027年に30周年」のページタイトル */
export function milestoneYearTitle(year: number, n: number): string {
  return `${year}年に${n}周年を迎える作品・ブランド・企業一覧`;
}

/** FAQ（FAQPage 構造化データ用） */
export function faqLd(qa: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: qa.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}
