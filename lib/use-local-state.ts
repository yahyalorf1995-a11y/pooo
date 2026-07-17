'use client'

// حفظ محلي في المتصفح — التطبيق ثابت (Static Export) بلا خادم،
// فالبيانات الشخصية تبقى في جهاز المستخدم فقط.
import { useEffect, useState } from 'react'

export function useLocalState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key)
      if (raw !== null) setValue(JSON.parse(raw) as T)
    } catch {
      // تجاهل القيم التالفة
    }
    setLoaded(true)
  }, [key])

  useEffect(() => {
    if (!loaded) return
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // تجاهل امتلاء التخزين
    }
  }, [key, value, loaded])

  return [value, setValue, loaded] as const
}

export function todayKey() {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}
