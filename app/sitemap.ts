import type { MetadataRoute } from "next";
import { getEntities, hasPage, isIndexable } from "@/lib/data";
import { FEATURE_YEARS, MILESTONES, SITE_URL, yearRange } from "@/lib/site";
import { featureTypes } from "@/lib/feature";
import { milestoneList } from "@/lib/milestone";
import { BORN_TYPE_INDEX_MIN, allDays, bornByYear, bornTypePairs, bornYears, dayParam, itemsOnDay } from "@/lib/pages";
import { ENTITY_TYPES } from "@/lib/types";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${SITE_URL}${p}`;
  // ビルド日を更新日にする（毎月の再ビルドで「今年○周年」などが更新されるため）
  const lastModified = new Date();
  const pages = ["/", "/search/", "/feature/", "/calendar/", "/birthdays/", "/today/", "/born/", "/about/", "/guide/", "/contact/", "/privacy/"];
  for (const y of yearRange()) pages.push(`/year/${y}/`);
  for (let m = 1; m <= 12; m++) pages.push(`/calendar/${m}/`, `/birthdays/${m}/`);
  for (const y of FEATURE_YEARS) pages.push(`/matome/${y}/`);
  pages.push("/milestone/");
  for (const n of MILESTONES) pages.push(`/milestone/${n}/`);
  // 「2027年に30周年」など。該当が少なく noindex のページは載せない
  for (const n of MILESTONES) for (const y of FEATURE_YEARS) if (milestoneList(y, n).length >= 3) pages.push(`/milestone/${n}/${y}/`);
  for (const y of FEATURE_YEARS) for (let m = 1; m <= 12; m++) pages.push(`/matome/${y}/${m}/`);
  for (const y of FEATURE_YEARS) for (const t of featureTypes()) pages.push(`/feature/${y}/${t}/`);
  for (const t of Object.keys(ENTITY_TYPES)) pages.push(`/type/${t}/`);
  for (const { month, day } of allDays()) {
    const { anniv, birthdays } = itemsOnDay(month, day);
    if (anniv.length + birthdays.length >= 3) pages.push(`/today/${dayParam(month, day)}/`);
  }
  // 件数が少なく noindex にしている生まれ年ページは載せない
  for (const y of bornYears()) if ((bornByYear().get(y)?.length ?? 0) >= 5) pages.push(`/born/${y}/`);
  for (const p of bornTypePairs()) if (p.count >= BORN_TYPE_INDEX_MIN) pages.push(`/born/${p.year}/${p.type}/`);
  // 薄い個別ページ（noindex）は載せない
  for (const e of getEntities()) if (hasPage(e) && isIndexable(e)) pages.push(`/e/${e.id}/`);
  return pages.map((p) => ({ url: u(p), lastModified }));
}
