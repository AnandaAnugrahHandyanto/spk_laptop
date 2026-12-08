import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SPK Pemilihan Laptop - TOPSIS & SAW',
  description: 'Sistem Pendukung Keputusan dengan TOPSIS dan SAW untuk pemilihan laptop',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="antialiased">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#111827" />
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem('spk_theme');var d=t?document.documentElement.classList.add('dark'),t2=document.documentElement.classList.contains('dark');var m=window.matchMedia('(prefers-color-scheme: dark)').matches;if(t==='dark'||t2||m){document.documentElement.classList.add('dark')}}catch(e){}})()` }} />
      </head>
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  )
}
