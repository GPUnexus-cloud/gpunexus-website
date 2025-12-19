import Contact from "@/components/landing/Contact";
import Cta from "@/components/landing/Cta";
import Expertise from "@/components/landing/Expertise";
import Footer from "@/components/landing/Footer";
import Form from "@/components/landing/Form";
import Hero from "@/components/landing/Hero";
import Partners from "@/components/landing/Partners";
import Trust from "@/components/landing/Trust";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Trust />
      <Expertise />
      <Partners />
      <Cta />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Contact />
          <Form />
        </div>
      </div>
      <Footer />
    </div>
  );
}
