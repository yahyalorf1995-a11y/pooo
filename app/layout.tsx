import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Sans_Arabic, Amiri } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import './globals.css'

const arabicSans = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-arabic-sans',
})

const arabicSerif = Amiri({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-arabic-serif',
})

export const metadata: Metadata = {
  title: {
    default: 'منظومة تشغيل الحياة',
    template: '%s | منظومة تشغيل الحياة',
  },
  description:
    'منظومة تشغيل شخصية بإطار عربي إسلامي علمي: نظام تنفيذ يومي، بروتوكولات طوارئ، بطاقات تشغيل، أشجار قرار، مسارات حياتية، والمحاور السبعة للقياس.',
  applicationName: 'منظومة تشغيل الحياة',
  keywords: [
    'منظومة تشغيل الحياة',
    'تطوير الذات',
    'بروتوكولات',
    'بطاقات تشغيل',
    'المحاور السبعة',
    'عادات',
    'انضباط',
  ],
}

export const viewport: Viewport = {
  themeColor: '#faf8f4',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`bg-background ${arabicSans.variable} ${arabicSerif.variable}`}
    >
      <body className="font-sans text-foreground antialiased min-h-svh flex flex-col">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  )
}
