import '@/app/globals.css'
import Header from '@/app/ui/header/header'
import Provider from './providers/providers'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Employees",
  description: 'Employees App',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="flex flex-col bg-gray-100 h-dvh">
        <Provider>
          <Header />
          <main className="flex flex-col flex-1 min-h-0">
            {children}
          </main>
        </Provider>
      </body>
    </html>
  )
}