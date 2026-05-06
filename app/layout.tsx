import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LinkedIn Outreach Tracker — Track Connection Request Response Rates',
  description: 'Chrome extension for recruiters and sales pros to track LinkedIn outreach campaigns and measure acceptance rates by message type.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d88fdb22-049d-48a4-b94b-357e9a268ccb"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
