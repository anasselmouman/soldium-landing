import type { Metadata } from "next";
import { Cairo, Orbitron } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["700", "900"],
});

export const metadata: Metadata = {
  title: "Soldium",
  description:
    "منظومة نمو رقمية مدعومة بالذكاء الاصطناعي. فعّل بوت تيليجرام وادخل عالم صولديوم.",
  icons: {
    icon: [{ url: "/assets/logo.png", type: "image/png" }],
    apple: "/assets/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${orbitron.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-[#030508] font-[family-name:var(--font-cairo)]">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.reducedMotion='true';}}catch(e){}})();`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
