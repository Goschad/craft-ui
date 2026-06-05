import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Header } from "@/components/layout/Header"
import { Sidebar } from "@/components/layout/Sidebar"
import { SidebarProvider } from "@/components/layout/SidebarContext"
import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: "craft/ui",
    template: "%s | craft/ui",
  },
  description:
    "Beautiful, production-ready UI components for modern interfaces. Copy, paste, ship.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={GeistSans.variable + " " + GeistMono.variable}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="bg-[#09090b] font-sans text-zinc-100 antialiased">
        <SidebarProvider>
          <Header />
          <div className="flex min-h-screen pt-14">
            <Sidebar />
            <main className="flex-1 min-w-0 md:ml-60">{children}</main>
          </div>
        </SidebarProvider>
      </body>
    </html>
  )
}
