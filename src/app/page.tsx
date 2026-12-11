import Image from "next/image";
import styles from "./page.module.css";
import Hero from "@/components/hero/Hero";
import Value from "@/components/value/Value";
import Types from "@/components/types/Types";

export default function Home() {
  return (
    <>
      <Hero/>
      <Value/>
      <Types />
    </>
  );
}
