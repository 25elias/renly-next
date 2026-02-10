import Image from "next/image";
import products from "../../../public/api/products";
import { IoLogoInstagram } from "react-icons/io5";


export default function Availables() {
  return (
    <div className="w-full h-full bg-gray-100/50 py-12">
      <div className="wrapper">
        <Headlines />

        <div className="flex itmes-center gap-4 overflow-x-auto  scrollbar-hover" >
            {products.slice(1,8).map(({image, sub_category}) => {
              return(
                      <div className="">
                          <div className="relative w-full h-full rounded-lg mb-2 overflow-hidden icon_card">
                              <img className="min-w-50 max-w-50 h-50 max-h-50 rounded-lg cover" src={image} alt={sub_category} />
                              <div className="icon_modal  bg-black/20">
                                <IoLogoInstagram className="w-8 h-7 text-white font-bold" />
                              </div>
                          </div>
                      </div>
              )
          })}
        </div>
      </div>
    </div>
  );
};


// Headline
export function Headlines(){
  return(
    <div className="capitalize text-center mb-6 ">
      <p className="body-text mb-1">Follow us</p>
      <h2 className="text-black/90 font-bold tracking-wide capitalize text-center">Follow us on <span className="text-green-800">instagram</span> </h2>
    </div>
  );
};
