import React from "react";
import { FaStar } from "react-icons/fa6";

export default function HeroContent() {
  return (
    <div>
        {/* title */}
        <div className="flex items-center justify-between gap-4 pb-4">
            <span>
                <h3>Beach Access Bungalow</h3>
                <p className="text-sm text-gray-400">Male, Vilmale</p>
            </span>
            <span>
                <span className="flex items-center justify-between gap-1">
                    <FaStar  className="w-4 h-4 text-yellow-400"/>
                    <FaStar  className="w-4 h-4 text-yellow-400"/>
                    <FaStar  className="w-4 h-4 text-yellow-400"/>
                    <FaStar  className="w-4 h-4 text-yellow-400"/>
                    <FaStar  className="w-4 h-4 text-yellow-400"/>
                </span>
                <p className="text-sm text-gray-400 text-right pt-2">$38 per/night</p>
            </span>
        </div>
      <div id="gallery" className="">
        <div className="grid sm:grid-cols-5 gap-2 rounded-lg overflow-hidden">
          <div className="sm:col-span-3 col-span-2 row-span-2 overflow-hidden">
            <img
              src="/rental_img_1.jpg"
              alt="Rental Image 1"
              className="max-h-[400px] w-full  object-cover overflow-hidden"
            />
          </div>
          <div>
            <img
              src="/rental_img_2.jpg"
              alt="Rental Image"
              className="w-full max-h-[250px] object-cover"
            />
          </div>
          <div>
            <img
              src="/rental_img_3.jpg"
              alt="Rental Image"
              className="w-full max-h-[250px] object-cover"
            />
          </div>
          <div className="rounded-r-tr-lg overflow-hidden">
            <img
              src="/rental_img_4.jpg"
              alt="Rental Image"
              className="w-full h-full object-cover rounded-r-tr-lg overflow-hidden"
            />
          </div>
          <div className=" rounded-r-br-lg overflow-hidden">
            <img
              src="/rental_img_5.jpg"
              alt="Rental Image"
              className="w-full h-full object-cover rounded-br-lg overflow-hidden"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
