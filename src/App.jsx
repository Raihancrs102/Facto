import "./../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import HeroSection from "./components/HeroSection";
import Navigation from "./components/Nav";
const App = () => {
  return (
  <>
    <div className="main-container">
      <Navigation/>
      <HeroSection/>
    </div>
  </>
  );
}
export default App;