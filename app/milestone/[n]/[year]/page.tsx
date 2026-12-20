import type { Metadata } from "next";
import Link from "next/link";
import EntityLink from "@/components/EntityLink";
import Breadcrumb from "@/components/Breadcrumb";
import AdSlot from "@/components/AdSlot";
import JsonLd from "@/components/JsonLd";
import Spotlight from "@/components/Spotlight";
import { itemListLd } from "@/lib/seo";
import { FEATURE_YEARS, MILESTONES } from "@/lib/site";
import { featureTypes } from "@/lib/feature";
import { bornYears } from "@/lib/pages";
import { milestoneList, milestoneYearTitle, typeLabel } from "@/lib/milestone";
import { BASE_KINDS } from "@/lib/types";
import type { Anniversary } from "@/lib/types";

type Props = { params: Promise<{ n: string; year: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return MILESTONES.flatMap((n) => FEATURE_YEARS.map((y) => ({ n: String(n), year: String(y) })));
}

const when = (a: Anniversary) => `${a.baseYear}年${a.month ? `${a.month}月` : ""}${a.day ? `${a.day}日` : ""}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const n = +p.n;
  const year = +p.year;
  const list = milestoneList(year, n);
  const names = list.filter((a) => a.type !== "company").slice(0, 3).map((a) => a.name);
  return {
    title: `${milestoneYearTitle(year, n)}${names[0] ? `｜${names[0]}ほか` : ""}`,
    description: `${year}年に${n}周年を迎えるのは${year - n}年に始まった・生まれたもの。${names.length ? `${names.join("、")}など` : ""}${list.length}件の漫画・アニメ・ゲーム・映画・ブランド・ミュージシャン・企業をジャンル別に紹介します。`,
    alternates: { canonical: `/milestone/${n}/${year}/` },
    // 該当がほとんどないページは検索結果に出さない
    ...(list.length < 3 ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function MilestoneYearPage({ params }: Props) {
  const p = await params;
  const n = +p.n;
  const year = +p.year;
  const base = year - n;
  const list = milestoneList(year, n);
  const types = featureTypes()
    .map((t) => [t, list.filter((a) => a.type === t)] as const)
    .filter(([, l]) => l.length > 0);
  return (
    <article className="article">
      <Breadcrumb items={[["節目別の特集", "/milestone/"], [`${n}周年`, `/milestone/${n}/`], [`${year}年`]]} />
      <p className="eyebrow">
        {n}TH ANNIVERSARY IN {year}
      </p>
      <h1>{milestoneYearTitle(year, n)}</h1>
      <p className="article-lead">
        {year}年に{n}周年を迎えるのは、{base}年に連載・放送・発売・公開・設立などを迎えたものです。
        {list.length > 0 ? (
          <>
            {list
              .slice(0, 3)
              .map((a) => a.name)
              .join("、")}
            など、{list.length}件をジャンル別にまとめました。
          </>
        ) : (
          "該当するデータはまだありません。"
        )}
      </p>
      <JsonLd data={itemListLd(milestoneYearTitle(year, n), list.map((a) => ({ name: a.name, href: a.page ? `/e/${a.entityId}/` : undefined })))} />

      <nav className="month-index" aria-label="ほかの年">
        <ul>
          {FEATURE_YEARS.map((y) => (
            <li key={y}>
              <Link href={`/milestone/${n}/${y}/`} aria-current={y === year ? "page" : undefined} className={y === year ? "current" : ""}>
                {y}年
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <Spotlight
        title={`${year}年に${n}周年を迎える注目の作品・ブランド`}
        items={list.slice(0, 6).map((a) => ({
          key: `${a.entityId}-${a.kind}`,
          href: a.page ? `/e/${a.entityId}/` : undefined,
          big: String(n),
          unit: "周年",
          name: a.name,
          tag: typeLabel(a.type),
          meta: `${when(a)}の${BASE_KINDS[a.kind]}`,
        }))}
      />

      {types.length > 1 && (
        <nav className="month-index" aria-label="目次">
          <h2>目次</h2>
          <ul>
            {types.map(([t, l]) => (
              <li key={t}>
                <a href={`#${t}`}>
                  {typeLabel(t)}（{l.length}）
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {types.map(([t, l]) => (
        <section className="card" key={t} id={t}>
          <h2>
            {year}年に{n}周年を迎える{typeLabel(t)}
          </h2>
          <ul className="article-list">
            {l.slice(0, 30).map((a) => (
              <li key={`${a.entityId}-${a.kind}`}>
                <b className="nth milestone">{n}周年</b>
                <EntityLink id={a.entityId} page={a.page}>{a.name}</EntityLink>
                <small>
                  {when(a)}の{BASE_KINDS[a.kind]}
                </small>
              </li>
            ))}
          </ul>
          {l.length > 30 && (
            <p className="more">
              <Link href={`/feature/${year}/${t}/`}>
                {year}年に周年を迎える{typeLabel(t)}をすべて見る
              </Link>
            </p>
          )}
        </section>
      ))}

      <nav className="month-index" aria-label="ほかの節目">
        <h2>{year}年のほかの節目</h2>
        <ul>
          {MILESTONES.filter((m) => m !== n).map((m) => (
            <li key={m}>
              <Link href={`/milestone/${m}/${year}/`}>{m}周年</Link>
            </li>
          ))}
        </ul>
      </nav>

      <AdSlot />
      <p className="muted small">
        日付は公開情報（Wikidataなど）をもとにしており、公式発表と異なる場合があります。
        <Link href={`/matome/${year}/`}>{year}年の周年まとめ</Link>
        {bornYears().includes(base) && (
          <>
            、<Link href={`/born/${base}/`}>{base}年に生まれたもの</Link>
          </>
        )}
        もあわせてどうぞ。
      </p>
    </article>
  );
}
