import Blogs from '@/components/blog/Blogs';
import BlogPage from '@/components/blog/BlogPage';
import Footer from '@/components/footer/Footer';




const Blog = () => {
  return (
    <div className=''>
      <div className="z-[-10] bg-[url(/rental_img_4.jpg)] bg-no-repeat bg-cover w-full h-[90vh]">
        <div className=" bg-[rgba(0,0,0,0.5)] h-full text-center flex flex-col items-center text-white text-bold md:py-34 py-14 gap-4">
          <span className="wrapper text-xs tracking-wide uppercase pb-2 md:pt-16">Rently Travel Blog</span>
          <p className="wrapper text-2xl text-white font-semibold  tracking-wide capitalize text-wrap">
            Planning a vacation near the future? Read our blog
          </p>

          {/* do later! */}
          {/* now doing it hhhh.. */}
          <div className='z-2000 wrapper'>
            <form className='flex flex-col md:flex-row items-center gap-2 '>
              <input type="text" name='places' placeholder='where do you want to go?' className='min-w-[240px] contact-form_input'/>
              <input type="text" name='checkin' placeholder='check-in' className='min-w-[100px] contact-form_input'/>
              <input type="text" name='checkout' placeholder='check-out' className='min-w-[100px] contact-form_input'/>
              <input type="text" name='guests' placeholder='guests' className='min-w-[100px] contact-form_input'/>
              <input type="button" value="search" placeholder='search' className='text-white min-w-[100px] contact-form_input_btn' />
            </form>
          </div>
        </div>
      </div>
      <div className="wrapper flex flex-col sm:flex-row justify-center sm:justify-between gap-6 py-12">
        <Blogs/>
        <BlogPage className="" />
      </div>
      <Footer />
    </div>
  )
}

export default Blog;