import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SampleDrawer from "@/components/SampleDrawer";
import QuoteModal from "@/components/QuoteModal";
import ReferenceModal from "@/components/ReferenceModal";
import QuickViewModal from "@/components/QuickViewModal";

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serifFont = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "STARLAM | Decorative Laminates & HPL UAE | Building Materials Trading LLC",
  description:
    "Dubai-based premier supplier of decorative laminates, high-pressure laminates (HPL), compact boards and modern architectural surfaces for interior fit-out, joinery, and furniture across the UAE.",
  keywords: [
    "Decorative Laminates UAE",
    "Mica Dubai",
    "HPL Sheets UAE",
    "Sunmica supplier Dubai",
    "Building Materials Trading LLC",
    "Woodgrain Laminates",
    "Marble Laminates",
    "Interior Fit Out Materials UAE"
  ],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sansFont.variable} ${serifFont.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-800 font-sans selection:bg-[#0266c8]/20 selection:text-[#0b345f]">
        <AppProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <SampleDrawer />
          <QuoteModal />
          <ReferenceModal />
          <QuickViewModal />
        </AppProvider>
      </body>
    </html>
  );
}
