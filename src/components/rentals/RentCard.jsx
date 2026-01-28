import React from "react";
import Link from "next/link";
import { FaHouseUser, FaLocationDot,  FaRegHeart, FaStar } from "react-icons/fa6";



export default function RentCard({rent}) {
  return (
    <div className="">
      <div className="h-[350px] pb-2 flex flex-col gap-4 rounded-md overflow-hidden shadow-md border border-gray-300 ">
        {/* Rental Card */}

        <div className=" h-[220px] relative rounded-md">
          <img
            src={rent.image}
            alt={rent.title}
            className="w-full h-full rounded-t overflow-hidden"
          />

          {/* renter Image */}
          <div className="p-2 w-full absolute bottom-[-18px] left-2 flex items-center justify-between gap-8">
            <div className="flex items-center justify-between gap-2">
              <div className="w-12 h-12 rounded-full">
                <img
                  src={rent.authorPic}
                  className=" w-full h-full border border-gray-100 overflow-hidden rounded-full"
                  alt="Mr. Abdi"
                />
              </div>
              <div className="flex items-center text-yellow-300">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
            </div>

            <FaRegHeart className="w-4 h-4 text-white mr-2" />
          </div>
          {/* floater */}
          <div className='bg-blue-600 absolute top-3 right-3 rounded-md'>
            <p className='text-xs text-gray-100 font-normal px-3 py-[0.5px] traching-wider'>verfied</p>
          </div>
        </div>

        {/* Renter Info. */}
        <div className="w-full px-4 py-2">
          <Link
            href="/"
            className="text-md text-gray-950 font-semibold"
          >
            {rent.title}
          </Link>
          <div className="pt-2">
            <span className="flex gap-2 text-xs text-gray-400">
              <FaLocationDot className="w-3 h-3" />
              {rent.address}
            </span>
            <div className="flex items-end justify-between gap-8">
              <span className="flex items-end gap-2 text-xs text-gray-400">
                <FaHouseUser className="w-3 h-3" />
                {rent.type}
              </span>
              <span className="flex items-end text-md text-red-900 font-semibold">{rent.price}
                <p className="text-xs text-red-600 font-light tracking-wide">/night</p>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
