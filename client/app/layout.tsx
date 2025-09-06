import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Nav from "../components/Nav";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LifeLoop",
  description: "A complete life tracker",
};
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const messages= await getMessages()
  const loacale=await getLocale();
  return (
    <html lang={loacale} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  const theme = localStorage.getItem('theme') || 'light';
                  document.documentElement.setAttribute('data-theme', theme);
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable}
        s antialiased `}
      >
        <NextIntlClientProvider locale={loacale} messages={messages}>
          <Nav />
          <div className="max-w-[1260px] mx-auto mt-10 flex items-center justify-center min-h-[calc(100vh-64px)]">
            {children}
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
