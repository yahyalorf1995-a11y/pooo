import type { Metadata } from 'next'
import Link from 'next/link'
import { DailyChecklist } from '@/components/daily-checklist'
import { protocols } from '@/lib/data/protocols'

export const metadata: Metadata = {
  title: 'اليوم | منظومة تشغيل الحياة',
  description:
    'نظام التنفيذ اليومي: بنود يومك، المهمة الأهم، ووصول فوري لبروتوكولات الطوارئ.',
}

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-8">
        <p className="text-sm text-muted-foreground">منظومة تشغيل الحياة</p>
        <h1 className="mt-1 font-serif text-3xl font-bold text-balance md:text-4xl">
          يومك الآن، لا معرفتك لاحقًا
        </h1>
        <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
          التنفيذ قبل المعرفة: أنجز بنود يومك أدناه، وإن ضاق الوقت أو الطاقة
          فاستخدم الحد الأدنى أو بروتوكولات الطوارئ.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DailyChecklist />
        </div>

        <div className="flex flex-col gap-6">
          <section
            aria-labelledby="emergency-title"
            className="rounded border border-border bg-card"
          >
            <h2
              id="emergency-title"
              className="border-b border-border p-4 font-semibold"
            >
              طوارئ الآن؟
            </h2>
            <ul className="p-2">
              {protocols.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/toolbox/protocols/${p.id}/`}
                    className="block rounded px-3 py-2 text-sm transition-colors hover:bg-muted"
                  >
                    <span className="font-medium text-destructive">
                      {p.title}
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                      {p.trigger}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="shortcuts-title"
            className="rounded border border-border bg-card"
          >
            <h2
              id="shortcuts-title"
              className="border-b border-border p-4 font-semibold"
            >
              اختصارات
            </h2>
            <ul className="p-2">
              <li>
                <Link
                  href="/start/"
                  className="block rounded px-3 py-2 text-sm hover:bg-muted"
                >
                  جديد هنا؟ دليل البدء السريع
                </Link>
              </li>
              <li>
                <Link
                  href="/axes/"
                  className="block rounded px-3 py-2 text-sm hover:bg-muted"
                >
                  التقييم الأسبوعي للمحاور السبعة
                </Link>
              </li>
              <li>
                <Link
                  href="/toolbox/"
                  className="block rounded px-3 py-2 text-sm hover:bg-muted"
                >
                  صندوق الأدوات كاملًا
                </Link>
              </li>
              <li>
                <Link
                  href="/tracks/"
                  className="block rounded px-3 py-2 text-sm hover:bg-muted"
                >
                  المسارات الحياتية
                </Link>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  )
}
