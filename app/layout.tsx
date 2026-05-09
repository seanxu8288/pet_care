import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "沐爪宠物洗护",
  description: "沐爪宠物洗护提供宠物清洁、皮毛养护、精修造型和到店预约服务。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
