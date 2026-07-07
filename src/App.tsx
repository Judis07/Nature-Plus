import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Problem from './components/Problem';
import Solution from './components/Solution';
import Impact from './components/Impact';
import Products from './components/Products';
import WhyChoose from './components/WhyChoose';
import Industries from './components/Industries';
import Technology from './components/Technology';
import Projects from './components/Projects';
import Awards from './components/Awards';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)]">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Marquee />
        <Problem />
        <Solution />
        <Impact />
        <Products />
        <WhyChoose />
        <Industries />
        <Technology />
        <Projects />
        <Awards />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
