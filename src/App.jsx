import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyChooseUs from './components/WhyChooseUs';
import HowItWorks from './components/HowItWorks';
import ForMerchants from './components/ForMerchants';
import DownloadCTA from './components/DownloadCTA';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <WhyChooseUs />
      <HowItWorks />
      <ForMerchants />
      <FAQ />
      <DownloadCTA />
      <Footer />
    </div>
  );
}

export default App;
