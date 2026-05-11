import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FeedbackRouter — Route Customer Feedback to the Right Team Instantly',
  description: 'AI analyzes incoming customer feedback and automatically routes to appropriate teams based on content, urgency, and customer tier.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="924f642b-c08e-4794-bb03-eadd3b42206b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
