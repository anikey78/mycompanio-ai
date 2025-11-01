import './globals.css'
import ThemeProvider from '../components/ThemeProvider'
export const metadata = {
  title: 'MyCompanio — AI Companion',
  description: 'Aniket Sharma — Founder',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
