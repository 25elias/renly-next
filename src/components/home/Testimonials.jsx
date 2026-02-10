import Image from "next/image";
import { FaStar, FaQuoteLeft } from "react-icons/fa6";
import { Headlines } from "./Available_Rents";


export default function Testimonials() {



  return (
    <div className="w-full h-full bg-gray-100/60 py-18">
      <Headlines />
      <div className="max-w-3xl px-4 mx-auto post ">
        <div className="h-full flex flex-col bg-white overflow-hidden rounded-xl">
          <div className="relative -left-10  flex justify-between items-center gap-2 overflow-visible">
            <div className="p-2 min-w-34 h-max flex justify-end bg-green-800 rounded-full overflow-hidden ">
              {/* Image testimonial */}
              <div className="overflow-hidden rounded-full min-w-20 max-w-20 min-h-20 max-h-20" >
                <Image
                  src="/man_dp2.jpg"
                  alt="Client Image"
                  width={100}
                  height={100}
                  className="object-cover w-full h-full overflow-hidden rounded-full border-3 border-gray-200" />
              </div>
            </div>
              {/* info testimonial */}
            <div className="flex flex-col min-w-full">
              <div className="mt-2">
                
                <h6 className="text-sm text-black font-semibold tracking-wider">Leslie Alexander</h6>
                
                <span className="text-xs text-black/60 font-semibold tracking-wider">Architecture</span>
                
                <div className="flex items-center gap-2 text-yelow mt-2">
                  <FaStar className="text-sm text-yellow-400" />
                  <FaStar className="text-sm text-yellow-400" />
                  <FaStar className="text-sm text-yellow-400" />
                  <FaStar className="text-sm text-yellow-400" />
                  <FaStar className="text-sm text-yellow-400" />

                  <span className="text-xs text-black/60 font-semibold tracking-wider">5.0</span>
                </div>
              </div>
            </div>
            <FaQuoteLeft className="w-9 h-9 bg-gray-200/80 rounded-full text-green-800 p-2" />
          </div>

          <p className="body-text pl-4 pr-2 my-4">Rently has boosted our booking requests by a staggering tenfold to our previous website. We're incredibly greateful.</p>
        </div>

        <div className="h-full flex flex-col bg-white overflow-hidden rounded-xl">
          <div className="relative -left-10  flex justify-between items-center gap-2 overflow-visible">
            <div className="p-2 min-w-34 h-max flex justify-end bg-green-800 rounded-full overflow-hidden ">
              {/* Image testimonial */}
              <div className="overflow-hidden rounded-full min-w-20 max-w-20 min-h-20 max-h-20" >
                <Image
                  src="/girl_db3.jpg"
                  alt="Client Image"
                  width={100}
                  height={100}
                  className="object-cover w-full h-full overflow-hidden rounded-full border-3 border-gray-200" />
              </div>
            </div>
              {/* info testimonial */}
            <div className="flex flex-col min-w-full">
              <div className="mt-2">
                
                <h6 className="text-sm text-black font-semibold tracking-wider">Leslie Alexander</h6>
                
                <span className="text-xs text-black/60 font-semibold tracking-wider">Architecture</span>
                
                <div className="flex items-center gap-2 text-yelow mt-2">
                  <FaStar className="text-sm text-yellow-400" />
                  <FaStar className="text-sm text-yellow-400" />
                  <FaStar className="text-sm text-yellow-400" />
                  <FaStar className="text-sm text-yellow-400" />
                  <FaStar className="text-sm text-yellow-400" />

                  <span className="text-xs text-black/60 font-semibold tracking-wider">5.0</span>
                </div>
              </div>
            </div>
            <FaQuoteLeft className="w-9 h-9 bg-gray-200/80 rounded-full text-green-800 p-2" />
          </div>

          <p className="body-text  pl-4 pr-2 my-4">Rently has boosted our booking requests by a staggering tenfold to our previous website. We're incredibly greateful.</p>
        </div>
      </div>
    </div>
  );
};