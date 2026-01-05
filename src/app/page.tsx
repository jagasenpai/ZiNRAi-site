import Link from "next/link";

const Card = ({ href, title, desc }: { href: string; title: string; desc: string }) => (
  <Link
    href={href}
    className="block rounded-2xl border border-white/10 bg-white/5 p-5 hover:bg-white/10 transition"
  >
    <div className="text-lg font-semibold">{title}</div>
    <div className="mt-2 text-sm text-white/70">{desc}</div>
  </Link>
);

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <header className="mx-auto max-w-5xl px-5 pt-10 pb-6">
        <div className="text-3xl font-bold">ZiNRAi</div>
        <div className="mt-2 text-white/70">
          FX初心者向け：Band申請・M4Markets講座・MT5連携・授業リンクをまとめる
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-5 pb-12">
        <div className="grid gap-4 md:grid-cols-2">
          <Card href="/band" title="A. Band：申請と使い方" desc="参加までの流れ・基本操作・FAQ" />
          <Card href="/m4markets" title="B. M4Markets：講座解説" desc="口座開設/入金/出金/注意点" />
          <Card href="/mt5" title="C. MT5：連携とエントリー" desc="ログイン接続・成行/指値/逆指値" />
          <Card href="/classes" title="D. 授業リンク一覧" desc="押すだけで授業へ（ずらーっと）" />
        </div>
      </section>
    </main>
  );
}