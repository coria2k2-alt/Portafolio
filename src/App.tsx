import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Projects } from './components/Projects';
import { Footer } from './components/Footer';

export function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Hero />
        <About />
        <Skills />
        <Education />
        <Projects />
      </main>
      <Footer />
    </>
  );
}

export default App;