import type { Metadata, Viewport } from 'next'
import './globals.css'
import Header from './components/Header'
import Footer from './components/Footer'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#0a0e17',
}

export const metadata: Metadata = {
  title: '科大讯飞虚拟人 - AI驱动的虚拟人解决方案',
  description: '科大讯飞虚拟人为企业提供一站式AI虚拟人解决方案，包括虚拟人定制、虚拟主播生成、虚拟人交互系统等，赋能政务、金融、文旅、教育、媒体等多行业。',
  keywords: '虚拟人,AI虚拟人,虚拟主播,数字人,科大讯飞,讯飞智作',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: '讯飞虚拟人',
  },
  formatDetection: {
    telephone: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-dark-900 text-white antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
