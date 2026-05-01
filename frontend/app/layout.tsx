import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'TaskNest - Система управления задачами',
  description: 'Kanban доска для управления задачами',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
