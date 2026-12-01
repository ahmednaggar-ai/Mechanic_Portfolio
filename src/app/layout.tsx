import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter, Tajawal } from "next/font/google";
import "./globals.css";

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "كيرلس مقبل موريس | فني ميكانيكا وصيانة سيارات",
  description:
    "موقع بورتفوليو شخصي لكيرلس مقبل موريس عبدالنور يعرض الخبرات المهنية، المهارات الأساسية، والمؤهلات الدراسية في مجال صيانة السيارات وقطع الغيار.",
};

export const viewport: Viewport = {
  themeColor: "#0d0f12",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      className={`${tajawal.variable} ${inter.variable} ${barlow.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
