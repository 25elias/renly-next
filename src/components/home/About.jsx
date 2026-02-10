import Image from 'next/image'
import Link from 'next/link'
import { MdArrowBack, MdArrowForward, MdOutlineArrowForward, MdPushPin } from 'react-icons/md';
import products from '../../../public/api/products';

const Abouts = () => {
  return (
    <div className='bg-gray-100 w-full h-full'>

      <div className='wrapper py-12'>
        <div className='flex flex-col sm:flex-row gap-4 mb-8'>

          <div className='mb-4'>
            <span className='text-xs sm:text-sm text-black/80 font-semibold flex items-center gap-2 mb-4 py-2 px-3 bg-white border border-gray-200 rounded-full shadow-sm capitalize tracking-wide w-max'>
              <MdPushPin className='w-5 h-5 text-green-700' />
              The best online furniture store
            </span>
            <h1 className=" text-black font-bold">Explore our <br /> <span className="text-green-900 ">Modern furniture collection</span></h1>
            <p className='my-4 text-sm text-black/70 font-medium leading-5 text-wrap md:mb-10'>Welcome to our rental platform! We are dedicated to providing you with a seamless & enjoyable renting experience. Our goal is to connect renters </p>
        
          {/* medium device btn-cta */}
          <div className='hidden sm:flex gap-4 items-center'>
            <Link href="/" className='btn-cta'>Shop now <MdOutlineArrowForward className='w-5 h-4' /></Link>
            <Link href="/" className='ml-10 w-max text-sm text-black font-semibold capitalize' >View all products</Link>
          </div>

          {/* Rating here */}

          </div>


          <div className='flex gap-4 pb-1 overflow-x-auto scrollbar-hover'>
            {products.slice(0, 4).map(({ category, image }) => {
              return (
                <div className='bg-white/50 flex flex-col rounded-xl border border-gray-100 p-2'>
                  <div 
                  key={category} 
                  className=" overflow-hidden min-w-50 max-w-50 max-h-40 min-h-40 ssm:min-w-70 sm:max-w-70 sm:max-h-60 sm:min-h-60 ">
                    <Image
                      src={image}
                      alt={category}
                      width={300}
                      height={400}
                      className="rounded-xl overflow-hidden"
                    />
                  </div>

                  <div className='mt-2 flex justify-between items-center'>
                      <Link href="/" className='w-max text-sm text-black font-semibold leading-6' >{category}<span className='w-max text-xs text-green-600 font-normal'> <br /> 2,500+ itmes</span></Link>
                      <Link href="/" className='' ><MdArrowForward className='w-9 h-9 py-2 bg-green-900 text-white rounded-full'/></Link>
                  </div>
                </div>
              );
            })}
          </div>
            
            {/* <div className='w-full h-max flex items-center gap-2'>
              <Link href="/" className='' ><MdArrowBack className='w-9 h-9 py-2 bg-green-900 text-white rounded-full'/></Link>
              <Link href="/" className='' ><MdArrowForward className='w-9 h-9 py-2 bg-yellow-400 text-black rounded-full'/></Link>
            </div> */}
            
        </div>
          {/* small device btn-cta */}
          <div className='sm:hidden flex items-center justify-end  mt-2'>
            <Link href="/" className='inline-flex items-center gap-2  w-max py-2 px-5 bg-green-900 text-xs sm:text-sm text-white font-semibold rounded-full capitalize tracking-wide'>Shop now <MdOutlineArrowForward className='w-5 h-4' /></Link>
          </div>
      </div>
    </div>

  );
};

export default Abouts;