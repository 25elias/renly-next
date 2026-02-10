import Link from "next/link";
import About from "@/components/home/About";
import Availables from "@/components/home/Available_Rents";
import Blogs from "@/components/home/blog/Blogs";
import Events from "@/components/home/Events";
import Newsletter from "@/components/home/Newsletter";
import Testimonials from "@/components/home/Testimonials";
import Categories from "@/components/home/Categories";
import Footer from "@/components/footer/Footer";
import Courses from "@/components/home/Courses";
import Faqs from "@/components/home/Faqs";


export default function Home() {
  return (
    
      <main className="min-h-full">
            <About />
            <Categories />
            <Courses />
            <Events />
            <Testimonials />
            <Blogs />
            <Availables />
            <Faqs />
            <Newsletter />
            <Footer />
      </main>
    
  );
}
