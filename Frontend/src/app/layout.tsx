import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Deepak Mohan | Frontend Developer Portfolio",
  description: "Modern portfolio of Deepak Mohan, a passionate Frontend Developer specializing in React and Next.js.",
  openGraph: {
    title: "Deepak Mohan | Frontend Developer",
    description: "Modern frontend developer portfolio built with Next.js and Framer Motion.",
    url: "https://deepak.dev",
    siteName: "Deepak Mohan Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
