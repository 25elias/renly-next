import Image from 'next/image'
import Link from 'next/link'

const Abouts = () => {
  return (
    <div className='wrapper pt-24 pb-12 flex flex-col sm:flex-row sm:justify-between gap-4 md:gap-12 mb-8'>

      <div className='w-[350px] h-full space-y-4'>
        <span className="text-4xl text-gray-800 font-normal leading-12 text-wrap max-w-md">Maldives Rentals Founder <br /> Stephanie Daring</span>
        <p className='mt-8 text-xs text-gray-500 font-normal leading-6 text-wrap line-clamp-3 md:mb-12'>Welcome to our rental platform! We are dedicated to providing you with a seamless & enjoyable renting experience. Our goal is to connect renters with the perfect property for their needs or a commercial space for their business.</p>
        <p className='text-xs text-gray-500 font-normal leading-6 line-clamp-3 text-wrap'>At our rental site, we prioritize convenience and efficieny. We understand that finding the right rental property can be time-consuming and overwhlming, so we've designed a user-friendly website to your convenience.</p>
      </div>
      <div className='overflow-hidden rounded-2xl max-w-[350px]'>
        <Image 
          src='/girl_db3.jpg'
          alt='About image'
          width={350}
          height={450}
          className='w-[350px] min-h-[400px] rounded-2xl overflow-hidden'
        />
      </div>
    </div>
  )
}

export default Abouts;