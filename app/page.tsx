import Link from "next/link";

export default function Home() {
  return (
    <section aria-labelledby="portal-title" className="grid min-h-svh place-items-center bg-background px-4 py-8 text-center sm:px-6">
      <div className="w-full max-w-xl rounded-2xl border border-border/75 bg-surface px-4 py-8 sm:px-10 sm:py-12">
        <p lang="en" dir="ltr" className="font-display text-sm font-bold tracking-[0.16em] text-accent sm:text-base">ARAB REFORGER</p>
        <h1 id="portal-title" className="mt-3 text-balance text-3xl font-black leading-tight sm:text-5xl">بوابة عرب ريفورجر</h1>
        <p className="mt-3 text-base leading-7 text-muted">مجتمع رول بلاي عربي في <bdi>Arma Reforger</bdi>.</p>
        <Link href="/explore" className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-accent px-6 py-3 font-bold text-accent-foreground hover:bg-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto">
          استكشف الموقع
        </Link>
      </div>
    </section>
  );
}
