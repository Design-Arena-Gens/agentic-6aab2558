import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Counting Sort in C | Linear Time Sorting",
  description:
    "Explore a production-ready counting sort implementation in C with linear time complexity, complete with analysis and usage guidance."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
