import type { Metadata } from "next";
import Link from "next/link";
import { ActivationIcon, ChatIcon, ShieldIcon } from "@/components/icons";
import { PageShell } from "@/components/page-shell";
import { DISCORD_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "شرح التفعيل",
  description: "من البحث عن سيرفر ARAB REFORGER داخل اللعبة إلى إدخال رمز التفعيل في ديسكورد وإكمال المقابلة.",
};

const steps = [
  {
    title: "ابحث عن سيرفر ARAB REFORGER",
    description: "افتح قائمة السيرفرات في Arma Reforger، واكتب «ARAB REFORGER» في شريط البحث، ثم اختر السيرفر وادخل عليه.",
  },
  {
    title: "حمّل المودات وانسخ رمز التفعيل",
    description: "حمّل المودات المطلوبة. بعد اكتمال التحميل، بيظهر لك رمز تفعيل داخل اللعبة. انسخ الرقم مثل ما هو.",
  },
  {
    title: "أدخل الرمز في بوت التفعيل",
    description: "في ديسكورد ARAB REFORGER، افتح قسم التفعيل واضغط زر «تفعيل حسابي» في رسالة البوت، ثم الصق الرقم وأرسل الطلب للإدارة.",
  },
  {
    title: "ادخل روم التفعيل وأكمل المقابلة",
    description: "بعد إرسال الطلب، يتم تحويلك إلى روم التفعيل لإجراء المقابلة مع فريق التفعيل. بعد اجتيازها، يتم توثيق حسابك وتقدر تدخل السيرفر.",
  },
];

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export default function ActivationPage() {
  return (
    <PageShell
      title="شرح تفعيل حسابك"
      description="ابدأ من داخل اللعبة، وأكمل طلب التفعيل والمقابلة في ديسكورد ARAB REFORGER."
      parent={{ href: "/join", label: "دليل الانضمام" }}
    >
      <div className="mx-auto max-w-7xl px-4 py-5 md:px-8 md:py-8 xl:max-w-[94rem] xl:px-10">
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-8">
          <section aria-labelledby="activation-steps" className="rounded-2xl border border-border bg-surface p-4 sm:p-6">
            <h2 id="activation-steps" className="text-lg font-bold sm:text-xl">خطوات التفعيل</h2>
            <ol className="mt-2 divide-y divide-border/70">
              {steps.map(({ title, description }, index) => (
                <li key={title} className="flex items-start gap-3 py-3">
                  <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-lg bg-accent/15 text-sm font-bold text-accent">
                    {(index + 1).toLocaleString("ar-SA")}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-bold leading-7">{title}</h3>
                    <p className="text-base leading-7 text-muted">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="activation-bot" className="section-card rounded-2xl border border-border bg-surface p-4 sm:p-6">
            <h2 id="activation-bot" className="text-lg font-bold sm:text-xl">بوت التفعيل في ديسكورد</h2>
            <div className="mt-3 rounded-xl border border-border/70 border-s-4 border-s-emerald-500 bg-background p-4 sm:p-5">
              <p className="text-sm font-bold text-emerald-300">توضيح لزر البوت داخل ديسكورد</p>
              <p className="mt-2 text-xl font-bold leading-snug text-foreground sm:text-2xl">ضع الرقم الظاهر لك بالشاشة</p>
              <p className="mt-2 text-base leading-7 text-muted">اضغط الزر الأخضر في البوت، ثم الصق رقم التفعيل اللي ظهر لك داخل اللعبة.</p>
              <span className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-base font-bold text-white">
                <ActivationIcon className="size-5 shrink-0" /> تفعيل حسابي
              </span>
            </div>
            <p className="mt-2 text-sm leading-6 text-muted">استخدم الرقم في بوت التفعيل فقط، ولا تنشره في أي قناة.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {DISCORD_URL && (
                <a href={DISCORD_URL} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-bold text-accent-foreground hover:bg-foreground ${focus}`}>
                  <ChatIcon className="size-5" /> انضم عبر ديسكورد
                </a>
              )}
              <Link href="/rules" className={`inline-flex min-h-11 items-center rounded-lg border border-border px-4 py-2 text-sm font-bold text-accent hover:border-accent ${focus}`}>
                اقرأ القوانين
              </Link>
            </div>
          </section>
        </div>

        <aside className="mt-5 flex items-start gap-3 rounded-xl border border-border/75 bg-accent/10 p-4 sm:items-center lg:mt-6">
          <ShieldIcon className="mt-1 size-5 shrink-0 text-accent sm:mt-0" />
          <div>
            <p className="font-bold text-accent">«من جاء للعب لا يسعى لتخريب»</p>
            <p className="mt-0.5 text-sm leading-6 text-muted">هدفنا من التفعيل توفير تجربة لعب آمنة للجميع والحد من التخريب داخل السيرفر.</p>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
