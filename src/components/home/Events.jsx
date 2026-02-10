import Image from 'next/image'
import Link from 'next/link'
import { MdArrowBack, MdArrowForward, MdOutlineArrowForward, MdPushPin } from 'react-icons/md';
import products from '../../../public/api/products';
import DealOfDay from './Deals/DealOfDay';


export default function Events() {
  return (
    <div className="h-full space-y-8">
      <div className='wrapper '>
        <div className='pt-24 pb-12 flex flex-col sm:flex-row sm:justify-between gap-4 mb-8'>
          <div className='w-full text-center bg-gray-100/50 rounded-xl py-16 space-y-4'>
            <h2 className="text-md text-black font-semibold text-wrap capitalize">Flash <span className="text-green-900 ">Sale!</span></h2>
            <p className='body-text md:mb-10 capitalize'>Get 20% - Limited time offer</p>
          
          <div >
            <Link href="/" className='btn-cta'>Shop now <MdOutlineArrowForward className='w-5 h-4' /></Link>
          </div>

          {/* Special offer */}

          </div>

          <div className='sm:w-10/20 flex flex-col'>
            <div className="flex gap-4 bg-transparent max-h-max overflow-x-auto scrollbar-hover">
              {products.slice(0, 4).map(({ category, image }) => {
                return (
                  <div
                    key={category}
                    className=""
                  >
                    <div className="border border-gray-100 p-2 min-w-40 pb-2 rounded-xl overflow-hidden object-contain">
                      <Image
                        src={image}
                        alt={category}
                        width={300}
                        height={400}
                        className="p-2 border border-green-500  min-w-45 max-w-50 min-h-70 object-contain rounded-xl overflow-hidden"
                      />
                    </div>

                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <DealOfDay />
      </div>
    </div>
  );
};
