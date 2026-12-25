// src/app/layout.tsx (DO NOT add 'use client')
import './globals.css'
import type { Metadata } from 'next'
import ResponsiveLayout from '../components/ResponsiveLayout'

export const metadata: Metadata = {
  title: 'Bedasa Negash | Full Stack Developer',
  description: 'Portfolio of Bedasa Negash, Information Systems graduate and Full Stack Developer.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body><ResponsiveLayout>{children}</ResponsiveLayout></body>
    </html>
  )
}
