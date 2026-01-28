import Link from "next/link";
import About from "@/components/home/About";
import Features from "@/components/home/Features";
import Availables from "@/components/home/Available_Rents";
import Blogs from "@/components/home/blog/Blogs";
import Events from "@/components/home/Events";
import Newsletter from "@/components/home/Newsletter";
import Testimonials from "@/components/home/Testimonials";
import Categories from "@/components/home/Categories";
import Destination from "@/components/home/Destination";
import Footer from "@/components/footer/Footer";


export default function Home() {
  return (
    
      <main className="min-h-full">
        <div className="absolute z-[-10] top-0 left-0 right-0 bg-[url(/rental_img_4.jpg)] bg-no-repeat bg-cover w-full h-[90vh]">
          <div className="bg-[rgba(0,0,0,0.1)] w-full h-full text-center flex flex-col items-center text-white text-bold py-28 space-y-4">
            <h1 className="text-xs tracking-normal uppercase pb-2">Stay with us and feel loke home</h1>
            <p className="text-6xl text-white font-semibold capitalize max-w-md leading-24 text-wrap">A unique maldives experince</p>
          </div>
        </div>
        <div className='absolute top-[90vh] left-0 right-0 '>
            <About />
            <Categories />
            <Destination />
            <Features />
            <Events />
            <Testimonials />
            <Availables />
            <Newsletter />
            <Blogs />
            <Footer />
        </div>
      </main>
    
  );
}
