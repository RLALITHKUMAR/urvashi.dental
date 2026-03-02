import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { LenisProvider } from "@/components/providers/LenisProvider";

const poppins = Poppins({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ninan's Dental Clinic | Premium Dental Care in Mysuru",
  description:
    "Experience 5-star dental care at Ninan's Dental Clinic in Mysuru. Expert dentists, modern facilities, and personalized treatments for your perfect smile.",
  keywords: [
    "Dental Clinic Mysuru",
    "Dentist Mysore",
    "Root Canal",
    "Dental Implants",
    "Teeth Whitening",
    "Braces Mysuru",
    "Cosmetic Dentistry",
  ],
  authors: [{ name: "Ninan's Dental Clinic" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Ninan's Dental Clinic - Premium Dental Care in Mysuru",
    description:
      "Experience 5-star dental care with expert dentists and modern facilities.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ninan's Dental Clinic",
    description: "Premium Dental Care in Mysuru",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${inter.variable} antialiased bg-background text-foreground`}
      >
        <LenisProvider>{children}</LenisProvider>
        <Toaster />
      </body>
    </html>
  );
}
