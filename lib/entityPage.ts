/**
 * 個別ページ（/e/ID/）を作るかどうか・検索結果に出すかどうかの判定。
 * fs を使わない純粋な関数だけを置き、クライアント側のコンポーネントからも使えるようにしている。
 */
import type { Entity } from "./types";

/** 手作業で登録したデータの知名度（厳選した有名作品なので上位に出す） */
export const MANUAL_POP = 100;

/** 検索エンジンに載せる個別ページの最低知名度（Wikidataのサイトリンク数） */
export const INDEX_MIN_POP = 15;

/**
 * 個別ページを作る範囲。
 * - "manual"    : 手作業で登録・確認したものだけ（AdSense審査向け。薄い自動生成ページを作らない）
 * - "indexable" : 手作業分＋概要文があり知名度が一定以上のもの
 * - "all"       : すべて
 * ページを作らないものも、年別・ジャンル別の一覧や逆引き検索には名前・日付・周年が載る（リンクなし）。
 */
export const PAGE_MODE: "manual" | "indexable" | "all" = "manual";

/** 手作業で登録したデータか */
export function isManual(e: Pick<Entity, "pop">): boolean {
  return e.pop >= MANUAL_POP;
}

/**
 * 個別ページを検索結果に出す（index）かどうか。
 * 手作業で登録・確認したデータか、概要文があり知名度が一定以上のものだけを対象にする。
 */
export function isIndexable(e: Entity): boolean {
  if (isManual(e)) return true;
  return !!e.summary && e.pop >= INDEX_MIN_POP && e.bases.some((b) => b.year !== null || b.kind === "birthday");
}

/** 個別ページを作るかどうか */
export function hasPage(e: Entity): boolean {
  if (PAGE_MODE === "all") return true;
  if (PAGE_MODE === "manual") return isManual(e);
  return isIndexable(e);
}
