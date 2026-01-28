import React from "react";
import RentDetail from "./RentDetail";
import HeroContent from "./HeroContent";
import { SideForm } from "./SideForm";
import ShortLinks from "./ShortLinks";
import Link from "next/link";



export function Links() {
  return (
      <div className="bg-gray-100  flex items-center mt-4 ">
        <ul className="w-full wrapper p-2 hidden sm:flex sm:items-start sm:justify-start gap-4 lg:gap-8 pr-4">
          {ShortLinks.map(({ title, link }) => {
            return (
              <li key={link} className="">
                <Link href={link} className="text-sm text-gray-600 font-[500] ">
                  {title}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
  );
};


export default function RentDetailPage() {
  return (
    <div>
      {/* shortcuts/links */}
      <div className="w-full">
        <Links />
      </div>

      {/* Hero Content */}
      <div className="py-6 wrapper">
        <HeroContent />
      </div>

      <div className="wrapper w-full h-full flex flex-col md:flex-row gap-8">
        <div className="w-full h-full">
          <RentDetail />
        </div>
        <div>
          <SideForm />
        </div>
      </div>
    </div>
  );
}
