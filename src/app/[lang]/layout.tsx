'use client';

import { ThemeProvider } from "@/contexts/ThemeContext";
import { Inter, Roboto } from "next/font/google";
import { Locale } from "@/types";
import { useParams } from "next/navigation";

// 載入字體
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const roboto = Roboto({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
});

export default function LocaleLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const params = useParams();
  const lang = (params.lang as string || 'en') as Locale;

  return (
    <html lang={lang} suppressHydrationWarning>
      <body 
        className={`${inter.variable} ${roboto.variable} font-sans antialiased bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300`}
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
} 