import Navbar from "./components/Narbar";
import HeroSection from "./components/HeroSection";
import CardGrid from "./components/CardGrid";
import NestedCheckbox from "./components/NestedCheckbox";
import "./index.css"

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <CardGrid />
      <div className="p-6 bg-gray-100">
        <NestedCheckbox />
      </div>
    </div>
  );
}

export default App;
