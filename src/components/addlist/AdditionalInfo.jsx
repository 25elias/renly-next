export function AdditionalInfo() {
  return (
    <div>
      <div className="pt-6">
        <span className="flex gap-1 items-base pt-12">
          <input type="checkbox" className="" />
          <p>Show Contact form instead of Booking Form</p>
        </span>
      </div>
      <div className="">
        <span className="flex gap-1 items-base pt-12">
          <input type="checkbox" className="" />
          <p>
            Allow instant Booking? If checked, you will not have the option to
            reject abooking request.
          </p>
        </span>
      </div>
      <button className="w-40 mt-6 btn-cta">Continue</button>
    </div>
  );
}