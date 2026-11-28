
import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://hari-prakash-portfolio-l2-ten.vercel.app"
  ),

  title: "Hari Prakash K | Portfolio",

  description:
    "Hari Prakash K — Data Analytics, AI & Machine Learning, and Software Development. Explore my projects, experience, achievements, and technical skills.",

  openGraph: {
    title: "Hari Prakash K | Portfolio",
    description:
      "Data Analytics | AI & Machine Learning | Software Development",
    url: "https://hari-prakash-portfolio-l2-ten.vercel.app",
    siteName: "Hari Prakash K Portfolio",
    images: [
      {
        url: "/portfolio-og.png",
        width: 1200,
        height: 630,
        alt: "Hari Prakash K - Data Analytics, AI and Software Development Portfolio",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Hari Prakash K | Portfolio",
    description:
      "Data Analytics | AI & Machine Learning | Software Development",
    images: ["/portfolio-og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
