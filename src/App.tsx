
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";

import Services from "./sections/Services";
import About from "./sections/About";
import Benefits from "./sections/Benefits";

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Services />
        <About />
        <Benefits />
      </main>
    </>
  );
}

export default App;
