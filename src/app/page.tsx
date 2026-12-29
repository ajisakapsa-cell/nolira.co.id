import type { Metadata } from "next";
import About from "@/components/about/About";
import Hero from "@/components/hero/Hero";
import Value from "@/components/value/Value";
import Types from "@/components/types/Types";
import Usp from "@/components/usp/Usp";
import Location from "@/components/location/Location";
import Faq from "@/components/faq/Faq";

export const metadata: Metadata = {
  title: { absolute: "Perumahan Modern di Sukoharjo | Nolira.id" },
  description:
    "Temukan hunian modern Nolira di Kudu, Baki, Sukoharjo. Pilih tipe rumah dengan ruang nyaman, lingkungan tertata, dan akses ke fasilitas sehari-hari.",
  alternates: {
    canonical: "https://nolira.co.id/",
  },
  openGraph: {
    title: "Perumahan Modern di Sukoharjo | Nolira.id",
    description:
      "Temukan hunian modern Nolira di Kudu, Baki, Sukoharjo. Pilih tipe rumah dengan ruang nyaman, lingkungan tertata, dan akses ke fasilitas sehari-hari.",
    url: "https://nolira.co.id/",
    siteName: "Nolira.id",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Perumahan Modern di Sukoharjo | Nolira.id",
    description:
      "Temukan hunian modern Nolira di Kudu, Baki, Sukoharjo. Pilih tipe rumah dengan ruang nyaman, lingkungan tertata, dan akses ke fasilitas sehari-hari.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function Page() {
  return(
    <>
    <Hero/>
    <About/>
    <Value/>
    <Types/>
    <Usp/>
    <Location/>
      <Faq/>
    </>
  )
}