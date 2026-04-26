import type { Metadata } from "next";
import { Inter, Tajawal } from "next/font/google";
import "./globals.css";

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "كيرلس مقبل موريس | فني ميكانيكا وصيانة سيارات",
  description:
    "موقع بورتفوليو شخصي لكيرلس مقبل موريس عبدالنور يعرض الخبرات المهنية، المهارات الأساسية، والمؤهلات الدراسية في مجال صيانة السيارات وقطع الغيار.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" className={`${tajawal.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
