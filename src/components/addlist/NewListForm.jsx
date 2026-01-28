export function NewListForm() {
  return (
    <div>
      {/* Title */}
      <div className="flex justify-between gap-24 py-8">
        <div>
          <h4 className="w-10 sm:w-20 md:w-30 lg:w-60">Title</h4>
        </div>
        <div className="w-5/2 flex flex-col gap-2">
          <p>Title</p>
          <input type="text" className="contact-form_input" />
        </div>
      </div>
      {/* Category */}
      <div className="flex justify-between gap-24 py-8">
        <div>
          <h4 className="w-10 sm:w-20 md:w-30 lg:w-60">Category</h4>
        </div>
        <div className="w-5/2 flex flex-col sm:flex-row gap-4">
          <div className="flex flex-col gap-2 w-full">
            <p>Category</p>
            <select
              name="category"
              id="list_category"
              className="text-sm text-gray-600 border-1 border-gray-200 bg-gray-100 rounded-md p-2"
            >
              <option className="text-sm text-gray-400">0</option>
            </select>

            <span className="flex gap-1 items-base pt-12">
              <input type="checkbox" className="" />
              <p>Allow guests above capacity?</p>
            </span>
          </div>
          <div className="flex items-start flex-col gap-2 w-full">
            <p>Listed In/Room Type</p>
            <span className="flex gap-1 items-base ">
              <input type="checkbox" className="" />
              <p>Children(ages 2-12) will not be charged</p>
            </span>
            <span className="flex items-start flex-col gap-2 pt-12">
              <p>
                Maximum extra guests above capacity (if extra guests are
                allowed)
              </p>
              <input type="text" className="contact-form_input" />
            </span>
          </div>
        </div>
      </div>

      {/* City and Neighborhood */}
      <div className="flex justify-between gap-24 py-8">
        <div className="">
          <h4 className="w-10 sm:w-20 md:w-30 lg:w-60">
            City and Neighborhood
          </h4>
        </div>
        <div className="w-5/2 flex flex-col sm:flex-row gap-4">
          <div className="flex flex-col gap-2 w-full">
            <p>City</p>
            <select
              name="category"
              id="list_category"
              className="text-sm text-gray-600 border-1 border-gray-200 bg-gray-100 rounded-md p-2"
            >
              <option className="text-sm text-gray-400">Male</option>
            </select>
          </div>
          <div className="flex flex-col gap-2 w-full">
            <p>Neighborhood</p>
            <select
              name="neighbor"
              id="list_neighbor"
              className="text-sm text-gray-600 border-1 border-gray-200 bg-gray-100 rounded-md p-2"
            >
              <option className="text-sm text-gray-400">Central Island</option>
            </select>
          </div>
        </div>
      </div>

      {/* Country */}
      <div className="flex justify-between gap-24 py-8">
        <div className="">
          <h4 className="w-10 sm:w-20 md:w-30 lg:w-60">Country</h4>
        </div>
        <div className="flex flex-col gap-2 w-full">
          <p>Country</p>
          <select
            name="city"
            id="city_category"
            className="text-sm text-gray-600 border-1 border-gray-200 bg-gray-100 rounded-md p-2"
          >
            <option className="text-sm text-gray-400">Maldives</option>
          </select>
        </div>
        <div className="flex flex-col gap-2 w-full"></div>
      </div>

      {/* Property Desription */}
      <div className="flex justify-between gap-24 py-8">
        <div>
          <h4 className="w-10 sm:w-20 md:w-30 lg:w-60">Property Desription</h4>
        </div>
        <div className="flex flex-col gap-2 w-full">
          <p>Property Desription</p>
          <textarea
            placeholder="Describe your listing"
            className="contact-form_input"
          ></textarea>
        </div>
      </div>
      {/* Affiliate Link */}
      <div className="flex justify-between gap-24 py-8">
        <div>
          <h4 className="w-10 sm:w-20 md:w-30 lg:w-60">Affiliate Link.</h4>
        </div>
        <div className="flex flex-col gap-2 w-full">
          <p>
            Affiliate Link. User will be redirect to this link when he wants to
            make a booking.
          </p>
          <input type="text" className="contact-form_input" />
        </div>
      </div>
    </div>
  );
}
