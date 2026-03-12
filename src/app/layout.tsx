import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Sunny Homestay | Luxury Luxury in Nature | Veeranarayanam, S. Kota",
  description: "Welcome to Sunny Homestay. Your premier escape featuring an outdoor pool, child-friendly activities, and authentic S. Kota hospitality in Veeranarayanam, Srungavarapu kota.",
  keywords: ["Sunny Homestay", "Srungavarapu Kota", "Veeranarayanam", "Luxury Homestay", "Andhra Pradesh Tourism"],
  openGraph: {
    title: "Sunny Homestay | Luxury Luxury in Nature",
    description: "Experience pure luxury in nature at Sunny Homestay, Srungavarapu Kota.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${plusJakartaSans.variable} ${playfairDisplay.variable} antialiased bg-stone-50 text-stone-900 selection:bg-amber-200`}
      >
        {children}
      </body>
    </html>
  );
}

