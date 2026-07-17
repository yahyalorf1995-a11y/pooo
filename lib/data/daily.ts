// نظام التنفيذ اليومي — البنود الأساسية لليوم المقبول
export interface DailyItem {
  id: string
  text: string
  period: 'صباح' | 'نهار' | 'مساء'
  cardHref?: string
  minimum?: boolean // ضمن "يوم الحد الأدنى"
}

export const dailyItems: DailyItem[] = [
  {
    id: 'fajr',
    text: 'صلاة الفجر في وقتها + أذكار الصباح',
    period: 'صباح',
    cardHref: '/toolbox/cards/morning/',
    minimum: true,
  },
  {
    id: 'quran',
    text: 'ورد القرآن (5 آيات على الأقل بتدبر)',
    period: 'صباح',
    minimum: true,
  },
  {
    id: 'move',
    text: 'حركة 10 دقائق (مشي أو تمدد)',
    period: 'صباح',
  },
  {
    id: 'main-task',
    text: 'إنجاز المهمة الأهم في جلسة تركيز عميق',
    period: 'نهار',
    cardHref: '/toolbox/cards/deep-work/',
    minimum: true,
  },
  {
    id: 'prayers',
    text: 'بقية الفروض في وقتها',
    period: 'نهار',
    minimum: true,
  },
  {
    id: 'family',
    text: '20 دقيقة نوعية مع الأهل بلا هاتف',
    period: 'مساء',
  },
  {
    id: 'review',
    text: 'مراجعة اليوم وتجهيز الغد (بطاقة المساء)',
    period: 'مساء',
    cardHref: '/toolbox/cards/evening/',
  },
  {
    id: 'sleep',
    text: 'أذكار النوم والنوم في الموعد الثابت',
    period: 'مساء',
    minimum: true,
  },
]
