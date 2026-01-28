import React from "react";
import { NewListForm } from "./NewListForm";
import { AdditionalInfo } from "./AdditionalInfo";



function AddNewList() {
  return (
    <div className="text-gray-600">
      <div className="py-8">process bar</div>
      {/* Description */}
      <div className="py-4">
        <div className="">
          <h4 className="py-4 text-lg text-gray-900 font-bold tracking-wide ">
            Description
          </h4>
          <span className="flex w-full bg-blue-400 py-2 px-2 text-sm text-gray-100 font-normal tracking-wider rounded-md">
            These fields are Mandatory. Main Category, Second Category,
            Property/Item City, Listing Price
          </span>
        </div>
        {/* New Listing Form */}
        <div>
          <div>
            <NewListForm />
          </div>
          {/* Additional Info */}
          <div>
            <AdditionalInfo />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddNewList;




