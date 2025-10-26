import AboutSection from "./AboutSection";
import GallerySection from "./GallerySection";

function App() {
  return (
    <div className="min-h-screen p-8 text-gray-200 flex bg-[#081018]">
      {/* Left half empty (for desktop laptop layout) */}
      <div className="w-1/2 pr-6">
        {/* intentionally left blank to match assignment */}
      </div>

      {/* Right half: widgets */}
      <div className="w-1/2 space-y-6">
        <AboutSection />
        <GallerySection />
      </div>
    </div>
  );
}

export default App;
