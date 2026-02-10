import { MdOutlineArrowForward } from "react-icons/md";
import Link from "next/link";
import Image from "next/image";




const Categories = () => {
    return(
        <div className=' bg-white w-full h-full py-12'>
            <div className="wrapper">
                <Headlines />
                <div className="grid grid-cols-1 sm:grid-cols-2 sm:grid-rows-2 gap-4 sm:gap-2 max-h-max">
                    
                    <div className="sm:row-span-2 pb-4 relative overflow-hidden flex flex-col sm:flex-row justify-start items-center gap-2 bg-gray-100/50 rounded-xl">
                        <div className="p-8 sm:p-4 flex flex-col gap-2 z-10">
                            <span className="w-max text-xs sm:text-sm text-black/60 font-semibold tracking-wide">Flat 15% discount</span>
                            <h3 className="text-black leading-8 sm:leading-10">Latest Stool <br /> Chairs</h3>
                            <p className="body-text py-1 leading-5">Lorem ipsum dolor sit, amet consecte urdolor sit, amet consectetur</p>
                                    
                            <Link href="/" className='hidden sm:inline-flex mt-4  items-center gap-2  w-max py-2 px-5 bg-green-900 text-xs sm:text-sm text-white font-bold rounded-full tracking-wider capitalize'>Shop now <MdOutlineArrowForward className='w-5 h-4' /></Link>
                        </div>
                        <div className="relative -mt-12 sm:mt-0">
                            <div className=" h-50 sm:h-120 sm:max-h-120 overflow-visible ">
                                <Image 
                                src="/chair_09.png"
                                alt="Stool chair"
                                width={300}
                                height={500}
                                className=" sm:relative -bottom-10 md:right-3 lg:right-10 object-cover overflow-visible"
                                />
                            </div>
                        </div>
                        <Link href="/" className='sm:hidden inline-flex my-2  items-center gap-2  w-max py-2 px-5 bg-green-900 text-xs sm:text-sm text-white font-bold rounded-full tracking-wider capitalize'>Shop now <MdOutlineArrowForward className='w-5 h-4' /></Link>

                    </div>

                    <div className="pb-4 relative overflow-hidden flex flex-col sm:flex-row justify-start items-center gap-2 bg-gray-100/50 rounded-xl">
                        <div className="p-8 sm:p-4 flex flex-col gap-2">
                            <span className="w-max text-xs sm:text-sm text-black/60 font-semibold tracking-wide">Flat 15% discount</span>
                            <h3 className="text-black leading-8 sm:leading-10">Latest Stool <br /> Chairs</h3>
                            <p className="body-text py-1 leading-5">Lorem ipsum dolor sit, amet consecte urdolor sit, amet consectetur</p>
                                    
                            <Link href="/" className='hidden sm:inline-flex mt-4  items-center gap-2  w-max py-2 px-5 bg-green-900 text-xs sm:text-sm text-white font-bold rounded-full tracking-wider capitalize'>Shop now <MdOutlineArrowForward className='w-5 h-4' /></Link>
                        </div>
                        <div className="relative -mt-12 sm:mt-0">
                            <div className=" h-50 sm:h-70 sm:max-h-70 overflow-visible ">
                                <Image 
                                src="/sofa_leather-01.png"
                                alt="leather sofa"
                                width={300}
                                height={500}
                                className=" sm:relative sm:-bottom-10 -right-2  object-cover overflow-visible"
                                />
                            </div>
                        </div>
                        <Link href="/" className='sm:hidden inline-flex mt-2  items-center gap-2  w-max py-2 px-5 bg-green-900 text-xs sm:text-sm text-white font-bold rounded-full tracking-wider capitalize'>Shop now <MdOutlineArrowForward className='w-5 h-4' /></Link>

                    </div>

                    <div className="pb-4 relative overflow-hidden flex flex-col sm:flex-row justify-start items-center gap-2 bg-gray-100/50 rounded-xl">
                        <div className="p-8 sm:p-4 flex flex-col gap-2">
                            <span className="w-max text-xs sm:text-sm text-black/60 font-semibold tracking-wide">Flat 15% discount</span>
                            <h3 className="text-black leading-8 sm:leading-10">Lightings</h3>
                            <p className="body-text py-1 leading-5">Lorem ipsum dolor sit, amet consecte urdolor sit, amet consectetur</p>
                                    
                            <Link href="/" className='hidden sm:inline-flex mt-4  items-center gap-2  w-max py-2 px-5 bg-green-900 text-xs sm:text-sm text-white font-bold rounded-full tracking-wider capitalize'>Shop now <MdOutlineArrowForward className='w-5 h-4' /></Link>
                        </div>
                        <div className="relative -mt-12 sm:mt-0">
                            <div className=" h-50 sm:h-70 sm:max-h-70 overflow-visible ">
                                <Image 
                                src="/lamp_gold_01.png"
                                alt="leather sofa"
                                width={300}
                                height={500}
                                className=" sm:relative sm:-bottom-10 -right-2  object-cover overflow-visible"
                                />
                            </div>
                        </div>
                        <Link href="/" className='sm:hidden inline-flex my-2  items-center gap-2  w-max py-2 px-5 bg-green-900 text-xs sm:text-sm text-white font-bold rounded-full tracking-wider capitalize'>Shop now <MdOutlineArrowForward className='w-5 h-4' /></Link>

                    </div>

                </div>
            </div>

        </div>
    )
 };

 export default Categories;


 // Headline
export const Headlines = () => {
  return(
    <div className="text-center capitalize py-2 mb-2">
      <span className="body-text">Descovering paradise in maldives island</span>
      <h2 className="text-black font-semibold capitalize tracking-wide py-2 my-2">Find your ideal maldives area</h2>
    </div>
  );
};
