
import About from "./About";
import Contact from "./Contact";
import Listings from "./Listings";



const Footer = () => {

  return (
    <footer className="relative">
      <div className="w-full h-full bg-gray-200 py-12">
        {/* Footer */}
          <div className="w-full h-full wrapper space-y-4 flex justify-between flex-col sm:flex-row  gap-4 text-gray-900">
            <div className="max-w-[300px]">
              <About />
            </div>
            <div className="w-[300px]">
              <Contact />
            </div>
            <div className="w-[150px]">
              <Listings />
            </div>
          </div>
      </div>
    </footer>
  );
};

export default Footer;
