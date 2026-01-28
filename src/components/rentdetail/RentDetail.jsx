import Link from "next/link";
import React from "react";
import {
  FaBed,
  FaBuilding,
  FaCouch,
  FaKitchenSet,
  FaPeopleGroup,
} from "react-icons/fa6";
import {
  MdBed,
  MdMicrowave,
  MdOutlineCellWifi,
  MdOutlineCheck,
  MdOutlineChildFriendly,
  MdOutlineElevator,
  MdOutlineEmojiEvents,
  MdOutlineFax,
  MdOutlineFreeBreakfast,
  MdOutlineLocalLaundryService,
  MdOutlinePauseCircleOutline,
  MdOutlinePets,
  MdOutlinePhone,
  MdOutlinePool,
  MdOutlineSmokeFree,
  MdOutlineSportsGymnastics,
  MdOutlineWheelchairPickup,
  MdTv,
} from "react-icons/md";

export default function RentDetail() {
  return (
    <div className="w-full h-full">
      {/* Upper Info */}
      <div className="flex flex-col sm:flex-row items-start justify-between gap-4 py-6">
        <ul className="flex flex-wrap items-center gap-2">
          <li className="p-1">
            <span className="flex gap-2 items-center">
              <FaBuilding className="w-5 h-5 text-blue-400" />
              <p>Shared Room</p>
            </span>
          </li>
          <li className="p-1">
            <span className="flex gap-2 items-center">
              <FaCouch className="w-5 h-5 text-blue-400" />
              <p>Condos</p>
            </span>
          </li>
          <li className="p-1">
            <span className="flex gap-2 items-center">
              <FaPeopleGroup className="w-5 h-5 text-blue-400" />
              <p>4 Guests</p>
            </span>
          </li>
          <li className="p-1">
            <span className="flex gap-2 items-center">
              <MdBed className="w-5 h-5 text-blue-400" />
              <p>Bed room</p>
            </span>
          </li>
        </ul>
        <button className="btn-cta">Check Availability</button>
      </div>
      {/* Middle Info/Detail */}
      <div className="mt-2 flex flex-col gap-8">
        {/* Description */}
        <div id="description" className="space-y-3 shadow-md border border-gray-100 p-8 rounded-lg">
          <h3>Listing Description</h3>
          <p className="text-sm">
            Sed debitis, iste, nesciunt modi ipsa alias exercitationem optio
            repudiandae porro nisi a maiores recusandae saepe nobis temporibus
            necessitatibus soluta eos quis!
          </p>
          <p className="text-sm">
            Modi recusandae accusamus accusantium soluta corporis adipisci
            quibusdam illum nisi eum suscipit! Quaerat unde nemo explicabo,
            voluptas possimus dignissimos excepturi recusandae ad.
          </p>
          <Link href="/addlist">view more</Link>
        </div>
        {/* Price Info */}
        <div id="price" className="space-y-3 shadow-md border border-gray-100 p-8 rounded-lg">
          <h3>Price info</h3>
          <div className="flex flex-col sm:flex-row justify-between gap-4 lg:gap-16 pt-2 pb-3">
            <ul className="text-sm w-full">
              <li className="p-1">Price per night: $25</li>
              <li className="p-1">Price per night(30+): $17</li>
              <li className="p-1">City Tax Fee: $17 Single Fee</li>
              <li className="p-1">
                Early Bird Discount: 10% discount for booking made 5 nights in
                advance
              </li>
            </ul>
            <ul className="text-sm w-full">
              <li className="p-1">Price per night(7d+): $25</li>
              <li className="p-1">Cleaning Fee: $15 Single Fee</li>
              <li className="p-1">Security Deposit: $5</li>
            </ul>
          </div>
        </div>
        {/* Sleeping Situation */}
        <div className="space-y-3 shadow-md border border-gray-100 p-8 rounded-lg">
          <h3>Sleeping Situation</h3>
          <div className="flex items-center justify-between gap-4 pt-2 pb-3">
            <ul className="text-sm p-2 border border-gray-200 w-40">
              <li className="p-1 ">Bedroom 1</li>
              <li className="p-1">1 King Bed</li>
              <li className="p-1">1 Couch</li>
            </ul>
          </div>
        </div>
        {/* Address */}
        <div className="space-y-3 shadow-md border border-gray-100 p-8 rounded-lg">
          <h3>Address</h3>
          <div className="text-sm flex flex-col sm:flex-row justify-between gap-4 lg:gap-16 pt-2 pb-3">
            <ul className="w-full">
              <li className="p-1">Address: Addis Ababa, Bole, 10024</li>
              <li className="p-1">Area: Bole, Airport</li>
              <li className="p-1">Country: Ethiopia</li>
            </ul>
            <ul className="w-full">
              <li className="p-1">City: Addis Ababa</li>
              <li className="p-1">Zip: 10024</li>
            </ul>
          </div>
        </div>
        {/* Details */}
        <div id="details" className="space-y-3 shadow-md border border-gray-100 p-8 rounded-lg">
          <h3>Details</h3>
          <div className="text-sm flex flex-col sm:flex-row justify-between gap-4 lg:gap-16 pt-2 pb-3">
            <ul className="w-full">
              <li className="p-1">Property: 111</li>
              <li className="p-1">Rooms: 1</li>
              <li className="p-1">Bathrooms: 1</li>
              <li className="p-1">Optional Service: Breakfast</li>
            </ul>
            <ul className="w-full">
              <li className="p-1">Property Size: 250spm</li>
              <li className="p-1">Bedrooms: 1</li>
              <li className="p-1">Outdoor Facilities: restaurant, bar</li>
            </ul>
          </div>
        </div>
        {/* Features */}
        <div id="amenities" className="space-y-3 shadow-md border border-gray-100 p-8 rounded-lg">
          <h3>Features</h3>
          {/* Amenities */}
          <div className="pt-2 pb-3">
            <h4 className="p-1">Amenities</h4>
            <div className=" text-sm flex flex-col sm:flex-row justify-between gap-4 lg:gap-16 pt-2 pb-3">
              <ul className="w-full">
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <MdMicrowave className="w-5 h-5 text-blue-400" />
                  </span>
                  Air Conditioner
                </li>
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <MdMicrowave className="w-5 h-5 text-blue-400" />
                  </span>
                  Heating
                </li>
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <FaKitchenSet className="w-5 h-5 text-blue-400" />
                  </span>
                  Kichen
                </li>
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <MdTv className="w-5 h-5 text-blue-400" />
                  </span>
                  Satelite channels
                </li>
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <MdOutlineLocalLaundryService className="w-5 h-5 text-blue-400" />
                  </span>
                  Washer
                </li>
              </ul>
              <ul className="w-full">
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <MdOutlineFax className="w-5 h-5 text-blue-400" />
                  </span>
                  Fax
                </li>
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <MdOutlineCellWifi className="w-5 h-5 text-blue-400" />
                  </span>
                  Internet
                </li>
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <MdOutlinePhone className="w-5 h-5 text-blue-400" />
                  </span>
                  Phone (booth/lines)
                </li>
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <MdOutlineSmokeFree className="w-5 h-5 text-blue-400" />
                  </span>
                  Smoke Detectors
                </li>
              </ul>
            </div>
          </div>
          {/* Bed and bath */}
          <div className="pt-2 pb-3">
            <h4 className="p-1">Bed and bath</h4>
            <div className="text-sm flex flex-col sm:flex-row justify-between gap-4 lg:gap-16 pt-2 pb-3">
              <ul className="w-full">
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <FaBed className="w-5 h-5 text-blue-400" />
                  </span>
                  Air Conditioner
                </li>
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <MdMicrowave className="w-5 h-5 text-blue-400" />
                  </span>
                  Heating
                </li>
              </ul>
              <ul className="w-full">
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <MdOutlinePhone className="w-5 h-5 text-blue-400" />
                  </span>
                  Phone
                </li>
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <MdOutlineSmokeFree className="w-5 h-5 text-blue-400" />
                  </span>
                  Smoke Detectors
                </li>
              </ul>
            </div>
          </div>
          {/* Facilities */}
          <div className="pt-2 pb-3">
            <h4>Facilities</h4>
            <div className="text-sm flex flex-col sm:flex-row justify-between gap-4 lg:gap-16 pt-2 pb-3">
              <ul className="w-full">
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <MdOutlineFreeBreakfast className="w-5 h-5 text-blue-400" />
                  </span>
                  Breakfast
                </li>
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <MdOutlineChildFriendly className="w-5 h-5 text-blue-400" />
                  </span>
                  Family/Kid Freindly
                </li>
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <MdOutlineSportsGymnastics className="w-5 h-5 text-blue-400" />
                  </span>
                  Gym
                </li>
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <MdOutlinePets className="w-5 h-5 text-blue-400" />
                  </span>
                  Pets Allowed
                </li>
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <MdOutlineEmojiEvents className="w-5 h-5 text-blue-400" />
                  </span>
                  Suitable for Events
                </li>
              </ul>
              <ul className="w-full">
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <MdOutlineElevator className="w-5 h-5 text-blue-400" />
                  </span>
                  Elevator in Building
                </li>
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <MdOutlinePauseCircleOutline className="w-5 h-5 text-blue-400" />
                  </span>
                  Frees Parking lot
                </li>
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <MdOutlinePool className="w-5 h-5 text-blue-400" />
                  </span>
                  Pool
                </li>
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <MdOutlineWheelchairPickup className="w-5 h-5 text-blue-400" />
                  </span>
                  Wheelchair Accessible
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* Terms and Privacy */}
        <div className="space-y-3 shadow-md border border-gray-100 p-8 rounded-lg">
          <div className="pt-2 pb-3">
            <h3>Terms and Privacy</h3>
            <div className="text-sm flex justify-between gap-4 lg:gap-16 pt-2 pb-3">
              <ul className="w-full">
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <MdOutlineCheck className="w-5 h-5 text-blue-400" />
                  </span>
                  Smoking Allowed
                </li>
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <MdOutlineCheck className="w-5 h-5 text-blue-400" />
                  </span>
                  Party Allowed
                </li>
              </ul>
              <ul className="w-full">
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <MdOutlineCheck className="w-5 h-5 text-blue-400" />
                  </span>
                  Elevator in Building
                </li>
                <li className="p-1 flex items-center gap-2">
                  <span>
                    <MdOutlineCheck className="w-5 h-5 text-blue-400" />
                  </span>
                  Children Allowed
                </li>
              </ul>
            </div>
            <div className="text-sm flex flex-col gap-4 py-6">
                <div className="py-4">
                    <h4 className="py-2">
                        Cancelation Policy
                    </h4>
                    <p>
                        Your cancelation coluptates illum iusto et, delectus, vel quibusdam culpa blanditiis harum magnam, accusamus neque molestias. Delectus dolorum ab possimus fugit? Blanditiis, amet odio?
                    </p>
                </div>
                <div className="py-4">
                    <h4 className="py-2">
                        Other Rules 
                    </h4>
                    <p>
                        We allow delectus, vel quibusdam culpa blanditiis harum magnam, accusamus neque molestias. Delectus dolorum ab possimus fugit? Blanditiis, amet odio?
                    </p>
                </div>
            </div>
          </div>
        </div>
      </div>
      {/* Review Section*/}
      
    </div>
  );
}
