import type { Metadata } from 'next'
import '../index.css'

export const metadata: Metadata = {
  title: '网盘搜索 - 影视音乐课程资料搜索',
  description: '搜索百度网盘、夸克网盘、阿里云盘等网盘资源，包含影视、音乐、课程、高考资料等',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen">{children}</body>
    </html>
  )
}
