import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from 'next/font/local';
import "./globals.css";
import { SiteContentProvider } from "@/content/SiteContentProvider";
import { fetchSiteContent } from "@/services/server";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  preload: false,
  subsets: ["latin"],
});

// Không preload: font 240KB này chưa được dùng ở trang nào (class font-mon-cheri chưa được áp dụng)
const monCheri = localFont({
  src: '../../public/DFVN TAN - MON CHERI.ttf',
  variable: '--font-mon-cheri',
  preload: false,
});

export const metadata: Metadata = {
  // Link tuyệt đối cho ảnh chia sẻ (Open Graph) và canonical
  metadataBase: new URL('https://www.mocproductions.com'),
  // Tiêu đề trên tab trình duyệt: trang con = "<tên trang> | MOC Nguyen Productions"
  title: {
    default: 'MOC Nguyen Productions — Wedding Film & Photography',
    template: '%s | MOC Nguyen Productions',
  },
  description: "MOC Nguyen Productions is a creative studio specializing in wedding film and photography, based in Vietnam.",
  keywords: "wedding film, wedding photography, videography, Vietnam, MOC Nguyen Productions",
  creator: "MOC Nguyen Productions",
  publisher: "MOC Nguyen Productions",
  applicationName: "MOC Nguyen Productions",
  // Icon tab: app/icon1.ico, app/icon2.png, app/apple-icon.png (chữ M trắng trên nền đen, cắt từ logo).
  // Không dùng app/favicon.ico: link của nó không có mã phiên bản nên Cloudflare giữ bản cũ tới 30 ngày.
  // public/favicon.ico chỉ để phục vụ ai gọi thẳng /favicon.ico.
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteContent = await fetchSiteContent();
  return (
    // suppressHydrationWarning (chỉ áp dụng cho thuộc tính của đúng thẻ này, không lan xuống con):
    // tiện ích trình duyệt như Grammarly tự thêm data-gr-ext-installed… vào <html>/<body> trước khi React chạy
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Ảnh project nằm trên Google CDN: mở kết nối sớm để giảm thời gian tải ảnh đầu tiên */}
        <link rel="preconnect" href="https://lh3.googleusercontent.com" />
        <link rel="dns-prefetch" href="https://lh3.googleusercontent.com" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <SiteContentProvider initialValues={siteContent}>{children}</SiteContentProvider>
      </body>
    </html>
  );
}
