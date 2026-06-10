import './index.css';
import Hero from './sections/Hero';
import About from './sections/About';
import AppDownload from './sections/AppDownload';
import HowItWorks from './sections/HowItWorks';
import CTA from './sections/CTA';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="app-container">
      <Hero />
      <About />
      <AppDownload />
      <HowItWorks />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
