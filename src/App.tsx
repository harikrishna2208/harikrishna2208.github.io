import { Footer } from "./components/layout/Footer";
import { Header } from "./components/layout/Header";
import { About } from "./components/sections/About";
import { CareerJourney } from "./components/sections/CareerJourney";
import { Contact } from "./components/sections/Contact";
import { Engineering } from "./components/sections/Engineering";
import { Hero } from "./components/sections/Hero";
import { Projects } from "./components/sections/Projects";
import { Skills } from "./components/sections/Skills";

const App = () => (
    <>
        <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-white"
        >
            Skip to content
        </a>
        <Header />
        <main id="main">
            <Hero />
            <About />
            <Skills />
            <CareerJourney />
            <Projects />
            <Engineering />
            <Contact />
        </main>
        <Footer />
    </>
);

export default App;
