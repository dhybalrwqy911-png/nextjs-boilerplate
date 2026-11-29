import Link from "next/link";
import { Suspense } from "react";
import { DiscordMemberCount } from "@/components/discord-member-count";
import {
  BookIcon, BuildingIcon, ChatIcon, CheckIcon, MapPinIcon, RadioIcon,
} from "@/components/icons";
import { getAnnouncements } from "@/lib/announcement-content";

const shortcuts = [
  { href: "/map", label: "الخريطة التفاعلية", description: "استكشف مواقع المدينة", Icon: MapPinIcon },
  { href: "/departments", label: "الأقسام والقطاعات", description: "الشرطة والإسعاف والإدارة", Icon: BuildingIcon },
  { href: "/rules", label: "القوانين", description: "راجع قوانين السيرفر", Icon: BookIcon },
  { href: "/news/sectors-applications", label: "التقديمات", description: "دليل التقديم على القطاعات", Icon: ChatIcon },
];

const resources = [
  { href: "/roleplay", label: "عالم الرول بلاي" },
  { href: "/jobs", label: "الوظائف والاقتصاد" },
  { href: "/faq", label: "الأسئلة الشائعة" },
];

const container = "mx-auto w-full max-w-[104rem] px-4 sm:px-6 lg:px-10 2xl:px-12";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const panel = "rounded-xl border border-border/65 bg-surface";

async function LatestNews() {
  const announcements = await getAnnouncements();
  const [featured, ...rest] = announcements;

  return (
    <section aria-labelledby="home-news" className={`min-w-0 p-4 sm:p-5 ${panel}`}>
      <header className="flex flex-wrap items-center justify-between gap-x-4 border-b border-border/65 pb-1">
        <h2 id="home-news" className="text-lg font-bold">آخر الأخبار والتحديثات</h2>
        <Link href="/news" className={`inline-flex min-h-11 items-center rounded-sm text-sm font-bold text-accent hover:underline ${focus}`}>كل الأخبار</Link>
      </header>
      <Link href={`/news/${featured.slug}`} className={`group mt-3 block rounded-lg ${focus}`}>
        <div className="min-w-0">
          <span className="text-sm font-semibold text-accent">{featured.tag}</span>
          <h3 className="mt-1 text-lg font-bold group-hover:text-accent">{featured.title}</h3>
          <p className="mt-1 line-clamp-2 text-sm leading-6 text-muted">{featured.excerpt}</p>
        </div>
      </Link>
      <ul className="mt-2 flex flex-wrap gap-x-5">
        {rest.slice(0, 2).map(({ slug, title }) => (
          <li key={slug}>
            <Link href={`/news/${slug}`} className={`inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-muted hover:text-accent ${focus}`}>
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Home() {
  return (
    <div className="bg-background pt-16 sm:pt-18">
      <section aria-labelledby="home-title" className="border-b border-border/65 bg-surface text-center">
        <div className={`flex flex-col items-center py-9 sm:py-14 ${container}`}>
          <h1 id="home-title" lang="en" dir="ltr" className="font-display text-[clamp(2.1rem,7vw,4.65rem)] font-bold leading-none tracking-wide text-foreground">
            ARAB REFORGER
          </h1>
          <p className="mt-2 text-xl font-bold text-accent sm:text-3xl">عرب ريفورجر</p>
          <p className="mt-3 text-base leading-7 text-muted sm:text-lg">مجتمع عربي للعب الواقعي في <bdi>Arma Reforger</bdi></p>
          <div className="mt-5 grid w-full max-w-md grid-cols-2 gap-2 sm:gap-3">
            <Link href="/join" className={`inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-3 py-2 text-sm font-bold text-accent-foreground hover:bg-foreground ${focus}`}>انضم إلى السيرفر</Link>
            <Link href="/about" className={`inline-flex min-h-12 items-center justify-center rounded-lg border border-border bg-background px-3 py-2 text-sm font-bold text-white hover:border-accent ${focus}`}>تعرّف على المشروع</Link>
          </div>
        </div>
      </section>

      <div className={`pt-4 pb-8 sm:pb-12 ${container}`}>
        <nav aria-label="معلومات المجتمع" className={`grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border/65 bg-border/65 lg:grid-cols-4`}>
          <Link href="/join/activation" className={`flex min-h-16 items-center justify-center gap-2 bg-surface p-2 text-center text-sm font-bold hover:text-accent ${focus} focus-visible:-outline-offset-2`}>
            <CheckIcon className="size-5 shrink-0 text-accent" /> شرح التفعيل
          </Link>
          <Link href="/map" className={`flex min-h-16 items-center justify-center gap-2 bg-surface p-2 text-center text-sm font-bold hover:text-accent ${focus} focus-visible:-outline-offset-2`}>
            <MapPinIcon className="size-5 shrink-0 text-accent" /> خريطة المدينة
          </Link>
          <div className="flex min-h-16 items-center justify-center gap-2 bg-surface p-2 text-center text-sm font-bold">
            <RadioIcon className="size-5 shrink-0 text-accent" /> سيرفر رول بلاي
          </div>
          <div className="flex min-h-16 items-center justify-center bg-surface p-2">
            <Suspense fallback={<span className="text-sm text-muted">مجتمع ديسكورد</span>}>
              <DiscordMemberCount showFallback />
            </Suspense>
          </div>
        </nav>

        <nav aria-label="أقسام الموقع" className="mt-4">
          <ul className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
            {shortcuts.map(({ href, label, description, Icon }) => (
              <li key={href} className="min-w-0">
                <Link href={href} className={`group flex h-full min-h-28 flex-col justify-center p-3 transition-colors hover:border-accent sm:p-5 ${panel} ${focus}`}>
                  <Icon className="mb-1 size-6 text-accent sm:mb-2 sm:size-7" />
                  <span className="block font-bold leading-snug text-white group-hover:text-accent sm:text-xl">{label}</span>
                  <span className="mt-1 block text-sm leading-snug text-muted">{description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-4 grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(16rem,1fr)_minmax(0,1.8fr)]">
          <section aria-labelledby="home-server" className={`p-4 sm:p-5 ${panel}`}>
            <h2 id="home-server" className="flex items-center gap-2 text-lg font-bold">
              <RadioIcon className="size-5 text-accent" /> حالة السيرفر
            </h2>
            <dl className="mt-3 divide-y divide-border/65 rounded-lg bg-background px-3 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-x-2 py-2.5">
                <dt className="text-muted">اسم البحث</dt>
                <dd><bdi lang="en">ARAB REFORGER</bdi></dd>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-x-2 py-2.5">
                <dt className="text-muted">الحالة المباشرة</dt>
                <dd>غير متاحة على الموقع</dd>
              </div>
            </dl>
            <Link href="/join/activation" className={`mt-1 inline-flex min-h-11 items-center rounded-sm text-sm font-bold text-accent hover:underline ${focus}`}>طريقة الدخول والتفعيل</Link>
          </section>
          <Suspense fallback={<section className={`p-4 sm:p-5 ${panel}`}><h2 className="text-lg font-bold">آخر الأخبار والتحديثات</h2></section>}>
            <LatestNews />
          </Suspense>
        </div>

        <nav aria-label="أدلة إضافية" className="mt-3 flex flex-wrap gap-x-5">
          {resources.map(({ href, label }) => (
            <Link key={href} href={href} className={`inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-muted hover:text-accent ${focus}`}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
