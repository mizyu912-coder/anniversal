export const SITE_NAME = "ANNIVERSARY DATABASE";
export const SITE_DESCRIPTION =
  "漫画・アニメ・ゲーム・映画・商品ブランド・ミュージシャン・上場企業が何年に何周年を迎えるかを検索できる周年データベース。";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://example.com").replace(/\/$/, "");

/** ビルド時点の年。年別ページの生成範囲の基準 */
export const BUILD_YEAR = new Date().getFullYear();
export const YEAR_FROM = 2020;
export const YEAR_TO = BUILD_YEAR + 10;
export const FEATURE_YEARS = [BUILD_YEAR, BUILD_YEAR + 1, BUILD_YEAR + 2, BUILD_YEAR + 3];

export function yearRange(): number[] {
  const ys: number[] = [];
  for (let y = YEAR_FROM; y <= YEAR_TO; y++) ys.push(y);
  return ys;
}

export const AMAZON_TAG = process.env.NEXT_PUBLIC_AMAZON_TAG || "";
export const RAKUTEN_AFF_ID = process.env.NEXT_PUBLIC_RAKUTEN_AFF_ID || "";

/** 節目別特集（/milestone/N/）で扱う周年 */
export const MILESTONES = [10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90, 100];

/** 運営者名（About・お問い合わせに表示）。個人名や屋号を出す場合は OPERATOR_NAME 変数で設定 */
export const OPERATOR_NAME = process.env.NEXT_PUBLIC_OPERATOR_NAME || `${SITE_NAME} 編集部`;
/** お問い合わせ用メールアドレス（任意） */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";
