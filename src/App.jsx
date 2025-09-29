import "./../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import AboutArea from "./components/AboutArea";
import CashFlow from "./components/CashFlow";
import Contact from "./components/Contact";
import FeatureArea from "./components/FeatureArea";
import Footer from "./components/Footer";
import Form from "./components/Form";
import HeroSection from "./components/HeroSection";
import HowItWorks from "./components/HowItWorks";
import LogoArea from "./components/LogoArea";
import Navigation from "./components/Nav";
import Pricing from "./components/Pricing";
import WhyCasa from "./components/WhyCasa";
const App = () => {
  return (
  <>
    <div className="main-container">
      <Navigation />
      <HeroSection />
      <FeatureArea />
      <LogoArea />
      <AboutArea />
      <HowItWorks/>
      <WhyCasa/>
      <Pricing/>
      <Contact/>
      <CashFlow/>
      <Footer/>
    </div>
  </>
  );
}
export default App;