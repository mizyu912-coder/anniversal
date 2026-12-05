import { ENTITY_TYPES } from "./types";
import type { EntityType } from "./types";

/** 特集ページを作る種別（キャラクターは誕生日ページで扱う） */
export function featureTypes(): EntityType[] {
  return (Object.keys(ENTITY_TYPES) as EntityType[]).filter((t) => t !== "character");
}

export function featureTitle(year: number, type: EntityType): string {
  const label = type === "company" ? "上場企業" : ENTITY_TYPES[type];
  return `${year}年に周年を迎える${label}一覧`;
}

/** 特集ページの検索結果用タイトル（「2027年 周年 アニメ」「2027年 30周年 アニメ」を想定） */
export function featureMetaTitle(year: number, type: EntityType, ns: number[]): string {
  const big = ns.filter((n) => n >= 10).slice(0, 3);
  return `${featureTitle(year, type)}${big.length ? `｜${big.map((n) => `${n}周年`).join("・")}など` : ""}`;
}
