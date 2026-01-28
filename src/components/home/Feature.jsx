import { FaRegBuilding } from "react-icons/fa6";
import { MdOutlineBungalow, MdCabin, MdApartment, MdOutlineVilla, MdHome, MdOutlineHome, MdOutlineBed, MdOutlineEmojiEvents, MdOutlineBeachAccess } from "react-icons/md";


const features = [
  {"title": "10",content: "years since business lounched.", "Date": "as of march 20, 2025 "},
  {"title": "20k",content: "Positive reviews from our guest.", "Date": "as of march 20, 2025 "},
  {"title": "87",content: "Apartments and villas in Maldives", "Date": "as of march 20, 2025 "},
  {"title": "$50k",content: "Earnings for a rental apartment.", "Date": "as of march 20, 2025 "},
  {"title": "1000+",content: "Bookings made through our websites.", "Date": "as of march 20, 2025 "},
  {"title": "7k",content: "Clients who have enjoyed a holiday through us.", "Date": "as of march 20, 2025 "},
  {"title": "85+",content: "Rental officers working in Maldives Islands.", "Date": "as of march 20, 2025 "},
  {"title": "$100k",content: "Rentals revenue processed monthly.", "Date": "as of march 20, 2025 "},
];


export default function Feature(){
  return (
    <div className="mt-8">
      <h4 className="p-0 text-xl">Fast Facts</h4>
      <ul className="w-full h-full flex flex-wrap gap-6 pt-2">
            {features.map(feature => {
                return(
                    <li key={feature.title} >
                        <div className="flex flex-wrap gap-2 mt-2 ">
                            {/* <span>{feature.Icon}</span> */}
                            <div className="w-[160px] h-[230px] p-8 border-gray-100 border-1 shadow-md ">
                              <p className="text-4xl text-gray-900 font-semibold p-0">{feature.title}</p>
                              <p className="text-sm text-gray-500 font-medium mt-2 mb-4">{feature.content}</p>
                              <p className="text-xs text-gray-400 pb-2">{feature.Date}</p>
                            </div>

                        </div>
                    </li>
                )
                }
            )}
      </ul>
    </div>
  );
};


// Headline
export function Headlines(){
  return(
    <div>
      
    </div>
  );
};
