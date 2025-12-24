import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Sidebar, MobileSidebar } from "@/components/Sidebar";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "PramanaAI | Valid Knowledge",
  description: "Enterprise Document Intelligence System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased h-screen overflow-hidden flex`}
      >
        {/* Desktop Sidebar */}
        <div className="hidden md:flex w-64 flex-col fixed inset-y-0 z-50">
          <Sidebar className="h-full" />
        </div>

        {/* Main Content */}
        <main className="flex-1 md:pl-64 h-full flex flex-col">
          <div className="md:hidden p-4 border-b flex items-center">
            <MobileSidebar />
            <span className="font-semibold ml-2 text-lg text-primary">PramanaAI</span>
          </div>
          <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
