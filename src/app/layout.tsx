import type { Metadata } from "next";
import { Faculty_Glyphic, Figtree, Work_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import NextTopLoader from "nextjs-toploader";
import SmoothScroll from "@/components/smooth-scroll/SmoothScroll";
import FloatingWhatsApp from "@/components/whatsapp/FloatingWhatsApp";
import Loader from "@/components/loader/Loader";

const facultyGlyphic = Faculty_Glyphic({
  variable: "--font-faculty-glyphic",
  subsets: ["latin"],
  weight: "400", // font ini hanya punya satu weight
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Nolira.id",
    template: "%s | Nolira.id",
  },
  description: "Hunian modern untuk setiap momen keluarga.", // sesuaikan
  robots: {
    index: false, // hapus kedua baris ini sebelum situs dipublikasikan
    follow: false,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${facultyGlyphic.variable} ${figtree.variable} ${workSans.variable}`}
    >
      <body>
        <Loader />
        <SmoothScroll>
          <NextTopLoader
            color="#dddddd"
            height={2}
            showSpinner={false}
            shadow={false}
          />
          <Header/>
          <main>{children}</main>
          <Footer/>
          <FloatingWhatsApp />
        </SmoothScroll>
      </body>
    </html>
  );
}