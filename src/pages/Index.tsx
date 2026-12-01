import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Method from "@/components/Method";
import Services from "@/components/Services";
import Appointment from "@/components/Appointment";
import Footer from "@/components/Footer";

const Index = () => (
  <>
    <a
      href="#sobre"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-paper focus:px-5 focus:py-3 focus:text-navy"
    >
      Pular para o conteúdo
    </a>
    <Header />
    <main>
      <Hero />
      <About />
      <Method />
      <Services />
      <Appointment />
    </main>
    <Footer />
  </>
);

export default Index;
