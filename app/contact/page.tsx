import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, OPERATOR_NAME, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description: `${SITE_NAME}へのお問い合わせ、掲載内容の誤りのご報告、未掲載作品の情報提供はこちらから。`,
  alternates: { canonical: "/contact/" },
};

const FORM_URL = process.env.NEXT_PUBLIC_REPORT_FORM_URL || "";

export default function Contact() {
  return (
    <article className="article policy">
      <h1>お問い合わせ</h1>
      <section className="card">
        <p>
          {SITE_NAME}（運営：{OPERATOR_NAME}）へのお問い合わせは、下記の方法でお願いします。掲載内容の誤りのご報告、未掲載の作品・ブランド・企業の情報提供、公式情報のご提供も歓迎しています。
        </p>
        {FORM_URL && (
          <p>
            <a href={FORM_URL} target="_blank" rel="noopener" className="btn">
              お問い合わせフォームを開く
            </a>
          </p>
        )}
        {CONTACT_EMAIL && (
          <p>
            メール：<a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        )}
        {!FORM_URL && !CONTACT_EMAIL && <p className="muted">お問い合わせ窓口は準備中です。</p>}
      </section>
      <section className="card">
        <h2>誤りをご報告いただく際のお願い</h2>
        <ul>
          <li>対象のページURL、または作品・企業名</li>
          <li>正しい日付と、その根拠となる公式サイト・公式発表のURL（分かる範囲で）</li>
        </ul>
        <p>いただいた内容は確認のうえ、毎月のデータ更新にあわせて反映します。個別の返信はお約束できませんのでご了承ください。</p>
      </section>
      <section className="card">
        <h2>個人情報の取り扱い</h2>
        <p>
          お問い合わせでいただいた個人情報は、回答や必要なご連絡のためにのみ利用します。詳しくは<Link href="/privacy/">プライバシーポリシー</Link>をご覧ください。
        </p>
      </section>
    </article>
  );
}
