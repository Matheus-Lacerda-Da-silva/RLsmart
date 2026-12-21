
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";

import Services from "./sections/Services";
import About from "./sections/About";
import Benefits from "./sections/Benefits";
import Cta from "./sections/Cta";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Services />
        <About />
        <Benefits />
        <Cta />
        <Footer />
      </main>
    </>
  );
}

export default App;
