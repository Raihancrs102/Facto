import "./../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import AboutArea from "./components/AboutArea";
import FeatureArea from "./components/FeatureArea";
import HeroSection from "./components/HeroSection";
import HowItWorks from "./components/HowItWorks";
import LogoArea from "./components/LogoArea";
import Navigation from "./components/Nav";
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
    </div>
  </>
  );
}
export default App;