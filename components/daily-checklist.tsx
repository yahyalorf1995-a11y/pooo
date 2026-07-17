'use client'

import Link from 'next/link'
import { dailyItems } from '@/lib/data/daily'
import { useLocalState, todayKey } from '@/lib/use-local-state'

interface DayState {
  date: string
  done: string[]
  mainTask: string
  minimumMode: boolean
}

const emptyDay = (): DayState => ({
  date: todayKey(),
  done: [],
  mainTask: '',
  minimumMode: false,
})

export function DailyChecklist() {
  const [day, setDay, loaded] = useLocalState<DayState>('life-os-day', emptyDay())

  // يوم جديد؟ صفّر القائمة تلقائيًا
  const state = day.date === todayKey() ? day : emptyDay()

  const items = state.minimumMode
    ? dailyItems.filter((i) => i.minimum)
    : dailyItems

  const doneCount = items.filter((i) => state.done.includes(i.id)).length

  function toggle(id: string) {
    const done = state.done.includes(id)
      ? state.done.filter((d) => d !== id)
      : [...state.done, id]
    setDay({ ...state, done })
  }

  const periods = ['صباح', 'نهار', 'مساء'] as const

  if (!loaded) {
    return (
      <div className="rounded border border-border bg-card p-6" aria-busy="true">
        <p className="text-sm text-muted-foreground">جارِ تحميل يومك…</p>
      </div>
    )
  }

  return (
    <section aria-labelledby="daily-title" className="rounded border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4">
        <div>
          <h2 id="daily-title" className="font-semibold">
            تنفيذ اليوم
          </h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {doneCount} من {items.length} بنود منجزة
          </p>
        </div>
        <button
          type="button"
          onClick={() => setDay({ ...state, minimumMode: !state.minimumMode })}
          aria-pressed={state.minimumMode}
          className={`rounded border px-3 py-1.5 text-sm transition-colors ${
            state.minimumMode
              ? 'border-accent bg-accent text-accent-foreground'
              : 'border-border bg-background text-muted-foreground hover:text-foreground'
          }`}
        >
          {state.minimumMode ? 'وضع الحد الأدنى مفعّل' : 'يوم صعب؟ فعّل الحد الأدنى'}
        </button>
      </div>

      <div className="border-b border-border p-4">
        <label htmlFor="main-task" className="mb-1.5 block text-sm font-medium">
          المهمة الأهم اليوم
        </label>
        <input
          id="main-task"
          type="text"
          dir="rtl"
          value={state.mainTask}
          onChange={(e) => setDay({ ...state, mainTask: e.target.value })}
          placeholder="اكتب مهمة واحدة فقط…"
          className="w-full rounded border border-border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none"
        />
      </div>

      <div className="p-4">
        {/* شريط تقدم */}
        <div
          role="progressbar"
          aria-valuenow={doneCount}
          aria-valuemin={0}
          aria-valuemax={items.length}
          aria-label="تقدم اليوم"
          className="mb-4 h-1.5 overflow-hidden rounded-full bg-muted"
        >
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{ width: `${items.length ? (doneCount / items.length) * 100 : 0}%` }}
          />
        </div>

        <div className="flex flex-col gap-5">
          {periods.map((period) => {
            const periodItems = items.filter((i) => i.period === period)
            if (periodItems.length === 0) return null
            return (
              <div key={period}>
                <h3 className="mb-2 text-xs font-semibold tracking-wide text-muted-foreground">
                  {period}
                </h3>
                <ul className="flex flex-col gap-1.5">
                  {periodItems.map((item) => {
                    const checked = state.done.includes(item.id)
                    return (
                      <li key={item.id}>
                        <div
                          className={`flex items-start gap-3 rounded border px-3 py-2.5 transition-colors ${
                            checked
                              ? 'border-primary/30 bg-primary/5'
                              : 'border-border bg-background'
                          }`}
                        >
                          <input
                            id={`item-${item.id}`}
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggle(item.id)}
                            className="mt-0.5 size-4 shrink-0 accent-[#14532d]"
                          />
                          <label
                            htmlFor={`item-${item.id}`}
                            className={`flex-1 text-sm leading-relaxed ${
                              checked ? 'text-muted-foreground line-through' : ''
                            }`}
                          >
                            {item.text}
                          </label>
                          {item.cardHref && (
                            <Link
                              href={item.cardHref}
                              className="shrink-0 text-xs text-primary underline-offset-2 hover:underline"
                            >
                              البطاقة
                            </Link>
                          )}
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          })}
        </div>

        {doneCount === items.length && items.length > 0 && (
          <p className="mt-4 rounded border border-primary/30 bg-primary/5 p-3 text-sm text-primary">
            الحمد لله — اكتمل يومك. {state.minimumMode ? 'يوم بحد أدنى منجز خير من يوم منهار.' : 'أتممت البنود كلها بفضل الله.'}
          </p>
        )}
      </div>
    </section>
  )
}
