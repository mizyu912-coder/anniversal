import type { Metadata } from "next";
import Link from "next/link";
import EntityLink from "@/components/EntityLink";
import Breadcrumb from "@/components/Breadcrumb";
import AdSlot from "@/components/AdSlot";
import JsonLd from "@/components/JsonLd";
import { itemListLd, wareki } from "@/lib/seo";
import { faqLd, milestoneList } from "@/lib/milestone";
import { getEntities } from "@/lib/data";
import { anniversariesInYear, sortByPop } from "@/lib/anniv";
import { featureTypes } from "@/lib/feature";
import { FEATURE_YEARS, MILESTONES } from "@/lib/site";
import { BASE_KINDS, ENTITY_TYPES } from "@/lib/types";
import type { Anniversary, EntityType } from "@/lib/types";

type Props = { params: Promise<{ year: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return FEATURE_YEARS.map((y) => ({ year: String(y) }));
}

/** タイトルやFAQで「作品」として挙げる種別 */
const WORK_TYPES: EntityType[] = ["manga", "anime", "game", "movie"];

const label = (t: EntityType) => (t === "company" ? "上場企業" : ENTITY_TYPES[t]);
const when = (a: Anniversary) => `${a.baseYear}年${a.month ? `${a.month}月` : ""}${a.day ? `${a.day}日` : ""}`;

/** 記事に載せる「大きな節目」：10周年以上の5の倍数 */
function picks(year: number) {
  const all = anniversariesInYear(getEntities(), year).filter((a) => a.n >= 10 && a.n % 5 === 0);
  const byType = new Map<EntityType, Anniversary[]>();
  for (const t of featureTypes()) byType.set(t, sortByPop(all.filter((a) => a.type === t)).slice(0, 10));
  // 節目別（大きい順）。企業の設立・上場が両方入らないよう1社1回に
  const byN = new Map<number, Anniversary[]>();
  for (const n of [...new Set(all.map((a) => a.n))].filter((n) => MILESTONES.includes(n)).sort((a, b) => b - a)) {
    const seen = new Set<string>();
    const list = sortByPop(all.filter((a) => a.n === n)).filter((a) => !seen.has(a.entityId) && !!seen.add(a.entityId));
    if (list.length) byN.set(n, list.slice(0, 6));
  }
  return { all, byType, byN, top: sortByPop(all).slice(0, 5) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const year = +(await params).year;
  const { top, all } = picks(year);
  // タイトルには企業より作品を出す（検索されやすいため）
  const head = sortByPop(all.filter((a) => WORK_TYPES.includes(a.type)))[0] ?? top[0];
  return {
    // 「2027年 周年」「2027年 30周年 アニメ」などの検索を想定し、年・節目・ジャンルを前半に入れる
    title: `【${year}年】周年を迎える作品まとめ｜${head ? `${head.name}${head.n}周年ほか ` : ""}アニメ・漫画・ゲーム・企業の節目`,
    description: `${year}年に10周年・20周年・30周年・50周年などを迎える作品・ブランド・企業を${all.length}件から厳選。${top.slice(0, 3).map((a) => `${a.name}が${a.n}周年`).join("、")}。漫画・アニメ・ゲーム・映画・ブランド・ミュージシャン・上場企業をジャンル別・節目別に紹介します。`,
    alternates: { canonical: `/matome/${year}/` },
  };
}

export default async function MatomePage({ params }: Props) {
  const year = +(await params).year;
  const { all, byType, byN, top } = picks(year);
  const types = [...byType.entries()].filter(([, list]) => list.length > 0);
  const big = sortByPop(all.filter((a) => a.n >= 50)).slice(0, 6);
  // 節目ごとの早見表（何年に始まったものが何周年か）
  const table = MILESTONES.map((n) => ({ n, base: year - n, list: milestoneList(year, n) }));
  const faq = [
    ...[30, 20, 10, 50]
      .map((n) => table.find((r) => r.n === n)!)
      .map((r) => {
        const names = r.list.filter((a) => WORK_TYPES.includes(a.type)).slice(0, 5).map((a) => a.name);
        return {
          q: `${year}年に${r.n}周年を迎える作品は？`,
          a: `${r.base}年（${wareki(r.base)}）に始まった・発売された作品が${r.n}周年を迎えます。${names.length ? `主なものは${names.join("、")}など` : "該当するデータはまだありません"}。`,
        };
      }),
    {
      q: `${year}年に100周年を迎える企業・ブランドは？`,
      a: (() => {
        const r = table.find((r) => r.n === 100)!;
        const names = r.list.filter((a) => a.type === "company" || a.type === "brand").slice(0, 5).map((a) => a.name);
        return `${r.base}年（${wareki(r.base)}）に創業・設立したものが100周年です。${names.length ? `主なものは${names.join("、")}など` : "該当するデータはまだありません"}。`;
      })(),
    },
  ];
  return (
    <article className="article">
      <Breadcrumb items={[[`${year}年`, `/year/${year}/`], ["まとめ"]]} />
      <p className="eyebrow">ANNIVERSARY {year}</p>
      <h1>{year}年に周年を迎える作品・ブランド・企業まとめ</h1>
      <p className="article-lead">
        {year}年は、
        {top.map((a, i) => (
          <span key={a.entityId + a.kind}>
            <EntityLink id={a.entityId} page={a.page}>{a.name}</EntityLink>が{a.n}周年
            {i < top.length - 1 ? "、" : ""}
          </span>
        ))}
        を迎えるなど、節目の年を迎える作品やブランドがそろっています。ここでは10周年以上の大きな節目をジャンル別に紹介します。
      </p>

      <JsonLd data={faqLd(faq)} />
      <JsonLd data={itemListLd(`${year}年に周年を迎える主な作品・ブランド・企業`, sortByPop(all).map((a) => ({ name: `${a.name}（${a.n}周年）`, href: a.page ? `/e/${a.entityId}/` : undefined })))} />
      <nav className="month-index" aria-label="目次">
        <h2>目次</h2>
        <ul>
          <li>
            <a href="#table">早見表</a>
          </li>
          {types.map(([t]) => (
            <li key={t}>
              <a href={`#${t}`}>{label(t)}</a>
            </li>
          ))}
          {[...byN.keys()].map((n) => (
            <li key={n}>
              <a href={`#n${n}`}>{n}周年</a>
            </li>
          ))}
          <li>
            <a href="#faq">よくある質問</a>
          </li>
        </ul>
      </nav>

      <nav className="month-index" aria-label="月別のまとめ">
        <h2>月別のまとめ</h2>
        <ul>
          {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
            <li key={m}>
              <Link href={`/matome/${year}/${m}/`}>{m}月</Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className="card" id="table">
        <h2>{year}年の周年早見表（何年生まれが何周年？）</h2>
        <div className="table-wrap">
          <table className="quick-table">
            <thead>
              <tr>
                <th>節目</th>
                <th>起算の年</th>
                <th>件数</th>
                <th>主な作品・ブランド</th>
              </tr>
            </thead>
            <tbody>
              {table.map((r) => (
                <tr key={r.n}>
                  <th>
                    <Link href={`/milestone/${r.n}/${year}/`}>{r.n}周年</Link>
                  </th>
                  <td>
                    {r.base}年<small>（{wareki(r.base)}）</small>
                  </td>
                  <td>{r.list.length}件</td>
                  <td>
                    {r.list.slice(0, 3).map((a, i) => (
                      <span key={a.entityId}>
                        {i > 0 && "、"}
                        <EntityLink id={a.entityId} page={a.page}>{a.name}</EntityLink>
                      </span>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {big.length > 0 && (
        <section className="card">
          <h2>50周年以上の大きな節目</h2>
          <ul className="article-list">
            {big.map((a) => (
              <li key={a.entityId + a.kind}>
                <b className="nth milestone">{a.n}周年</b>
                <EntityLink id={a.entityId} page={a.page}>{a.name}</EntityLink>
                <span className={`tag t-${a.type}`}>{label(a.type)}</span>
                <small>
                  {when(a)}の{BASE_KINDS[a.kind]}から{a.n}年
                </small>
              </li>
            ))}
          </ul>
        </section>
      )}

      {types.map(([t, list]) => (
          <section className="card" key={t} id={t}>
            <h2>
              {label(t)}（{year}年）
            </h2>
            <ul className="article-list">
              {list.map((a) => (
                <li key={a.entityId + a.kind}>
                  <b className="nth milestone">{a.n}周年</b>
                  <EntityLink id={a.entityId} page={a.page}>{a.name}</EntityLink>
                  <small>
                    {when(a)}の{BASE_KINDS[a.kind]}から{a.n}年
                  </small>
                </li>
              ))}
            </ul>
            <p className="more">
              <Link href={`/feature/${year}/${t}/`}>{year}年に周年を迎える{label(t)}をすべて見る</Link>
            </p>
          </section>
        ))}

      {[...byN.entries()].map(([n, list]) => (
        <section className="card" key={n} id={`n${n}`}>
          <h2>
            {year}年に{n}周年を迎えるもの
          </h2>
          <ul className="article-list">
            {list.map((a) => (
              <li key={a.entityId + a.kind}>
                <EntityLink id={a.entityId} page={a.page}>{a.name}</EntityLink>
                <span className={`tag t-${a.type}`}>{label(a.type)}</span>
                <small>
                  {when(a)}の{BASE_KINDS[a.kind]}
                </small>
              </li>
            ))}
          </ul>
          {MILESTONES.includes(n) && (
            <p className="more">
              <Link href={`/milestone/${n}/${year}/`}>
                {year}年に{n}周年を迎えるものをすべて見る
              </Link>
            </p>
          )}
        </section>
      ))}

      <section className="card" id="faq">
        <h2>よくある質問</h2>
        <dl className="faq">
          {faq.map(({ q, a }) => (
            <div key={q}>
              <dt>{q}</dt>
              <dd>{a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <nav className="month-index" aria-label="ほかの年のまとめ">
        <h2>ほかの年のまとめ</h2>
        <ul>
          {FEATURE_YEARS.filter((y) => y !== year).map((y) => (
            <li key={y}>
              <Link href={`/matome/${y}/`}>{y}年の周年まとめ</Link>
            </li>
          ))}
        </ul>
      </nav>

      <AdSlot />
      <p className="muted small">
        日付は公開情報（Wikidataなど）をもとにしており、公式発表と異なる場合があります。ほかの周年は
        <Link href={`/year/${year}/`}>{year}年の周年一覧</Link>、<Link href="/milestone/">節目別の特集</Link>、<Link href={`/born/${year - 30}/`}>{year - 30}年に生まれたもの</Link>から探せます。
      </p>
    </article>
  );
}
