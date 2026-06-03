import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import { SmoothCursor } from "@/components/ui/smooth-cursor";
import Projects from "./components/Projects";
import AboutSection from "./components/AboutSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <SmoothCursor/>
      <div>
        <Navbar />
      </div>



      <section
  className="
    min-h-[calc(100vh-80px)]
    flex
    items-center
    w-full
    overflow-hidden
    justify-center
  "
>
        <HeroSection />
      </section>

      <section className="min-h-[calc(100vh-80px)] flex items-center flex-col">
        <Projects />
      </section>

      <section>
        <AboutSection />
      </section>

      <section>
        <Footer/>
      </section> 

    </div>
  );
}

export default App;