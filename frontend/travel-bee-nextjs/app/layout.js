import './globals.css'

export const metadata = {
  title: 'Travel Bee - Sri Lanka Tours and Car Rentals',
  description: 'Discover Sri Lanka with Travel Bee - Tours, Car Rentals, and Travel Services',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  )
}
