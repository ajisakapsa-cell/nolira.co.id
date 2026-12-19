import type { Metadata } from "next";
import ComingSoon from "@/components/comingsoon/ComingSoon";

export const metadata: Metadata = {
  title: "Segera Hadir | Nolira",
  description: "Website Nolira sedang disiapkan.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ComingSoon />;
}