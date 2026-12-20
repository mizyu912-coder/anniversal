import Link from "next/link";

/** 個別ページがあればリンク、なければ名前だけを表示する */
export default function EntityLink({ id, page, className, children }: { id: string; page: boolean; className?: string; children: React.ReactNode }) {
  if (!page) return className ? <span className={className}>{children}</span> : <>{children}</>;
  return (
    <Link href={`/e/${id}/`} className={className}>
      {children}
    </Link>
  );
}
