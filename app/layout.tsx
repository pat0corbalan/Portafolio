import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'), // cambiá a tu dominio real en producción
  title: 'Patricio Corbalan | Desarrollador Web Full Stack',
  description:
    'Portafolio de Patricio Corbalan. Proyectos, habilidades y experiencia como desarrollador web full stack especializado en tecnologías modernas como Next.js, JavaScript y MongoDB.',
  keywords: [
    'Patricio Corbalan',
    'Desarrollador Web',
    'Full Stack',
    'Portafolio',
    'Next.js',
    'JavaScript',
    'MongoDB',
    'Frontend',
    'Backend',
  ],
  authors: [{ name: 'Patricio Corbalan', url: 'https://portafolio-one-hazel.vercel.app/' }],
  creator: 'Patricio Corbalan',
  openGraph: {
    title: 'Patricio Corbalan | Desarrollador Web Full Stack',
    description:
      'Descubre el portafolio de Patricio Corbalan, con proyectos destacados en desarrollo web moderno.',
    url: 'https://portafolio-one-hazel.vercel.app/',
    siteName: 'Patricio Corbalan',
    images: [
      {
        url: '/og-image.jpg', 
        width: 1200,
        height: 630,
        alt: 'Patricio Corbalan Portafolio',
      },
    ],
    locale: 'es_AR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Patricio Corbalan | Desarrollador Web Full Stack',
    description:
      'Portafolio de desarrollador web con experiencia en Next.js, JavaScript y MongoDB.',
    images: ['/og-image.jpg'], 
    creator: '@patocorbalan',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
