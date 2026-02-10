
import About from "./About";
import Contact from "./Contact";
import Listings from "./Listings";
import TopNavs from "./TopNavs";



const Footer = () => {

  return (
    <footer className="relative">
      <div className=" py-12 w-full h-full bg-green-700 text-white">
        {/* Footer */}
          <div className="wrapper space-y-4 flex flex-col sm:flex-row sm:items-center gap-8">
            <div className="sm:w-1/2">
              <About />
            </div>
            <div className="w-full">
              <TopNavs />
            </div>
          </div>
      </div>
    </footer>
  );
};

export default Footer;
