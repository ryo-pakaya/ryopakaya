import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Works } from "@/components/sections/works";
import { Journal } from "@/components/sections/journal";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="top">
        <Hero />

        <About />

        <Works />

        <Journal />

        <Contact />
      </main>

      <Footer />
    </>
  );
}
