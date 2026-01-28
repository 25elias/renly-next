import React from "react";

export default function LeaderShip() {
  return (
    <div className="w-full py-12">
      <h2 className="text-center mt-8">Meet Our Leadership</h2>
      <div className="w-full flex flex-col items-center md:flex-row flex-wrap gap-4">
        {/* Cards */}
        <div className="max-w-sm mx-auto w-max flex flex-col text-center items-center gap-2 border border-gray-300 bg-white shadow-md hover:shadow-lg px-3 pt-12 pb-24">
          <div className="w-20 h-20 rounded-full overflow-hidden">
            <img src="/man_dp1.jpg" alt="Mr. Darwin" />
          </div>
          <p className="text-sm text-gray-700 font-bold text-center">Trending Courses
            <br />
            <span className="text-sm text-gray-500 font-medium ">Head</span>
          </p>
          <p className="text-center content max-w-60 pt-12">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptatum, explicabo perspiciatis. Asperiores 
          </p>
        </div>
        <div className="max-w-lg mx-auto w-max flex flex-col text-center items-center gap-2 border border-gray-300 bg-white shadow-md hover:shadow-lg px-3 pt-12 pb-24">
          <div className="w-20 h-20 rounded-full overflow-hidden">
            <img src="/man_dp1.jpg" alt="Mr. Darwin" />
          </div>
          <p className="text-sm text-gray-700 font-bold text-center">Trending Courses
            <br />
            <span className="text-sm text-gray-500 font-medium ">Head</span>
          </p>
          <p className="text-center content max-w-60 pt-12">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptatum, explicabo perspiciatis. Asperiores 
          </p>
        </div>
        <div className="max-w-sm mx-auto w-max flex flex-col text-center items-center gap-2 border border-gray-300 bg-white shadow-md hover:shadow-lg px-3 pt-12 pb-24">
          <div className="w-20 h-20 rounded-full overflow-hidden">
            <img src="/man_dp1.jpg" alt="Mr. Darwin" />
          </div>
          <p className="text-sm text-gray-700 font-bold text-center">Trending Courses
            <br />
            <span className="text-sm text-gray-500 font-medium ">Head</span>
          </p>
          <p className="text-center content max-w-60 pt-12">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptatum, explicabo perspiciatis. Asperiores 
          </p>
        </div>

      </div>
    </div>
  );
};
