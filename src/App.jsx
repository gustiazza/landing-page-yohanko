import LangProvider from "./i18n/provider";
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import About from "./components/about";
import Services from "./components/services";
import Gallery from "./components/gallery";
import Process from "./components/process";
import Clients from "./components/clients";
import Legality from "./components/legality";
import Contact from "./components/contact";
import Footer from "./components/footer";
import WhatsAppFloat from "./components/whatsappfloat";

function App() {
  return (
    <LangProvider>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Process />
        <Clients />
        <Legality />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </LangProvider>
  );
}

export default App;
