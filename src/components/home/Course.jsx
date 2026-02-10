import Link from "next/link";
import { FaStar } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa6";
import { IoExpandOutline, IoStorefrontOutline } from "react-icons/io5";


export default function Course({ house }) {
    return (
            <div className="w-full sm:max-w-120 h-full p-2 flex flex-col sm:flex-row gap-4 sm:gap-2 rounded-xl border border-gray-200">
                <div className="bg-gray-100 rounded-xl relative px-4">
                    <div className="absolute top-2 left-2 text-xs text-white font-semibold py-1 rounded-full px-3 bg-green-700">10% off</div>
                    
                    <div className=" w-50 min-h-50 max-h-50 rounded-xl overflow-hidden">
                        <img className="w-full h-full bg-gray-100 rounded-xl overflow-hidden object-center" src={house.image} alt={house.title} />
                    </div>

                    <div className="absolute top-2 right-2 space-y-2">
                        <FaRegHeart className="w-7 h-7 text-green-800 bg-white p-1 rounded-full shadow-sm" />
                        <IoExpandOutline className="w-7 h-7 text-green-800 bg-white p-1 rounded-full shadow-sm" />
                        <IoStorefrontOutline className="w-7 h-7 text-green-800 bg-white p-1 rounded-full shadow-sm" />
                    </div>
                </div>
                <div className="w-full sm:w-50 flex flex-col gap-2 py-2 bg-white">
                    <span className="body-text flex gap-2 items-center">5.00<FaStar className="w-4 h-4 text-yellow-300" /></span>
                    
                    <Link href={house.path} className="flex items-center justify-between pt-2">
                        <h4 className="hover:underline font-bold tracking-wider">{house.title}</h4>
                    </Link>
                    <span>
                        <p className="body-text_sm line-clamp-3 py-2 text-wrap">{house.price}</p>
                        <p className="body-text">$60.00</p>
                    </span>
                </div>
            </div>
    );
};