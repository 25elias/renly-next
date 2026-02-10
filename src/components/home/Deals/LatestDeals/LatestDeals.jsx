import { MdOutlineArrowForward } from "react-icons/md";
import Link from "next/link";
import Image from "next/image";

const Categories = () => {
  return (
    <div className=" bg-white w-full h-full py-12">
      <div className="wrapper">
        <div className="grid grid-cols-1 sm:grid-cols-2  gap-4 sm:gap-2 max-h-max">

          <div className="pb-4 relative overflow-hidden flex flex-col sm:flex-row justify-start items-center gap-2 bg-gray-100/50 rounded-xl">
            <div className="p-8 sm:p-4 flex flex-col gap-2 z-100">
              <span className="w-max text-xs sm:text-sm text-black/60 font-semibold tracking-wide">
                Flat 15% discount
              </span>
              <h3 className="text-black leading-8 sm:leading-10">
                Latest Stool <br /> Chairs
              </h3>
              <p className="body-text py-1 leading-5">
                Lorem ipsum dolor sit, amet consecte urdolor sit, amet
                consectetur
              </p>

              <Link
                href="/"
                className="mt-4 btn-cta"
              >
                Shop now <MdOutlineArrowForward className="w-5 h-4" />
              </Link>
            </div>
            <div className="">
              <div className="h-50 sm:min-h-80 max-h-80 overflow-visible ">
                <Image
                  src="/stool_chair-remo.png"
                  alt="leather sofa"
                  width={300}
                  height={500}
                  className="h-50 sm:min-h-80 max-h-80  object-cover overflow-visible"
                />
              </div>
            </div>
          </div>

          <div className="pb-4 relative overflow-hidden flex flex-col sm:flex-row justify-start items-center gap-2 bg-green-800 rounded-xl">
            <div className="p-8 sm:p-4 flex flex-col gap-2 z-100">
              <span className="w-max text-xs sm:text-sm text-white font-semibold tracking-wide">
                Flat 15% discount
              </span>
              <h3 className="text-white leading-8 sm:leading-10">
                Latest Stool <br /> Chairs
              </h3>
              <p className="text-sm text-white font-semibold text-wrap tracking-wider py-1 leading-5">
                Lorem ipsum dolor sit, amet consecte urdolor sit, amet
                consectetur
              </p>

              <Link
                href="/"
                className="btn-cta_secondary"
              >
                Shop now <MdOutlineArrowForward className="w-5 h-4" />
              </Link>
            </div>
            <div className="">
              <div className="relative -right-10  h-50 sm:min-h-80 max-h-80 overflow-visible ">
                <Image
                  src="/sofa_leather-01.png"
                  alt="leather sofa"
                  width={300}
                  height={500}
                  className="h-50 sm:min-h-80 max-h-80  object-cover overflow-visible"
                />
              </div>
            </div>

          </div>


        </div>
      </div>
    </div>
  );
};

export default Categories;

