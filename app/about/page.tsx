import type { Metadata } from "next";
import Link from "next/link";
import { getEntities, isIndexable } from "@/lib/data";
import { OPERATOR_NAME, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "このサイトについて・運営者情報",
  description: `${SITE_NAME}の目的、周年の数え方、データの集め方と更新方針、運営者情報をまとめています。`,
  alternates: { canonical: "/about/" },
};

const FORM_URL = process.env.NEXT_PUBLIC_REPORT_FORM_URL || "";

export default function About() {
  const all = getEntities();
  const checked = all.filter(isIndexable).length;
  return (
    <article className="article policy">
      <h1>このサイトについて</h1>

      <section className="card">
        <h2>{SITE_NAME}とは</h2>
        <p>
          {SITE_NAME}は、漫画・アニメ・ゲーム・映画・商品ブランド・ミュージシャン・上場企業が「何年に何周年を迎えるか」を調べられる、日本の作品・ブランド・企業に特化した周年データベースです。
        </p>
        <p>
          周年記念の企画を考える出版・広告・マーケティングの担当者や、好きな作品の節目を前もって知りたいファンの方が、「2027年に30周年を迎えるアニメは？」「この作品は来年何周年？」といった疑問にすぐ答えを見つけられることを目指しています。
        </p>
      </section>

      <section className="card">
        <h2>できること</h2>
        <ul>
          <li>
            <Link href="/search/">逆引き検索</Link>：作品名・企業名から、起算日と次の節目の周年を調べる
          </li>
          <li>年別・節目別の一覧：指定した年に10周年・30周年・50周年などを迎えるものを、ジャンル別に探す</li>
          <li>
            <Link href="/matome/2027/">年ごとのまとめ記事</Link>・<Link href="/feature/">ジャンル別特集</Link>：その年の注目の節目をまとめて読む
          </li>
          <li>
            <Link href="/calendar/">周年カレンダー</Link>・<Link href="/today/">今日は何の日</Link>・<Link href="/birthdays/">キャラクター誕生日</Link>：日付から探す
          </li>
        </ul>
        <p>
          周年の数え方や起算日の考え方は、<Link href="/guide/">周年の数え方ガイド</Link>で詳しく解説しています。
        </p>
      </section>

      <section className="card">
        <h2>周年の数え方</h2>
        <p>
          連載開始・放送開始・発売・劇場公開・デビュー・設立などの日を起算日とし、その年の記念日に迎える満年数を周年として表示しています。1周年と5の倍数の周年を「節目」としています。年や年月までしか分からないものは、その精度のまま表示しています。海外で先に公開された作品は、世界で最初に公開された日を起算日にしています。
        </p>
      </section>

      <section className="card">
        <h2>データの集め方と更新方針</h2>
        <ul>
          <li>主要な作品・ブランド・企業は、公式サイトや公式発表で起算日を確認し、出典URLとともに手作業で登録しています。</li>
          <li>
            収録数を広げるため、オープンデータの
            <a href="https://www.wikidata.org/" target="_blank" rel="noopener">
              Wikidata
            </a>
            から日本の作品・企業などの起算日を毎月取り込んでいます。手作業で確認したデータがある場合はそちらを優先します。
          </li>
          <li>現在の収録数は{all.length.toLocaleString()}件です。そのうち、手作業で登録したものと、概要文・起算日がそろい知名度が一定以上のもの{checked.toLocaleString()}件を主要ページとして検索エンジンに公開し、それ以外は検索結果に出さない補助ページとしています。</li>
          <li>年別・ジャンル別の一覧やまとめ記事は、毎月のデータ更新にあわせて作り直し、「今年何周年か」が常に最新になるようにしています。</li>
          <li>誤りのご報告や公式情報のご提供をいただいた場合は、確認のうえ修正します。</li>
        </ul>
      </section>

      <section className="card">
        <h2>運営者情報</h2>
        <table className="facts">
          <tbody>
            <tr>
              <th>サイト名</th>
              <td>{SITE_NAME}</td>
            </tr>
            <tr>
              <th>運営者</th>
              <td>{OPERATOR_NAME}</td>
            </tr>
            <tr>
              <th>開設</th>
              <td>2026年11月</td>
            </tr>
            <tr>
              <th>お問い合わせ</th>
              <td>
                <Link href="/contact/">お問い合わせページ</Link>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="card">
        <h2>情報提供・誤りのご報告</h2>
        {FORM_URL ? (
          <p>
            未掲載の作品や誤りがありましたら、<a href={FORM_URL} target="_blank" rel="noopener">情報提供フォーム</a>からお知らせください。
          </p>
        ) : (
          <p>
            未掲載の作品や誤りがありましたら、<Link href="/contact/">お問い合わせページ</Link>からお知らせください。
          </p>
        )}
      </section>

      <section className="card">
        <h2>広告について</h2>
        <p>
          当サイトは、Google アドセンスなどの広告や、Amazonアソシエイト、楽天アフィリエイトなどのアフィリエイトプログラムを利用しています。詳しくは
          <Link href="/privacy/">プライバシーポリシー・免責事項</Link>をご覧ください。
        </p>
      </section>
    </article>
  );
}
