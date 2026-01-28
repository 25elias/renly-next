import React from 'react'

export default function UpperInfo() {
  return (
          <div className="flex items-center justify-between gap-4 py-6">
            <ul className="flex items-center gap-2">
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
  );
};
