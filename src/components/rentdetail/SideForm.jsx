import Link from "next/link";
import products from "../../../public/api/products";
import Image from "next/image";


export function SideForm() {
  return (
    <div className="mt-8 w-full h-max md:w-[280px] pb-8 flex flex-col  sm:flex-row justify-start md:flex-col gap-8 sm:gap-2 md:gap-4 rounded-2xl shadow-md border border-gray-200">
      {/* Booking Form */}
      <div className="mt-10 w-full px-8">
        <form className="w-full flex flex-col text-sm">
          <input
            type="text"
            name="name"
            id="name"
            placeholder="Where do you want go?"
            required
            className="contact-form_input"
          />
          <input
            type="text"
            name="check"
            id="checkin"
            placeholder="Check-In"
            required
            className="
            contact-form_input placeholder:font-bold"
          />
          <input
            type="text"
            name="check"
            id="checkout"
            placeholder="Check-Out"
            className="contact-form_input"
          />
          <input
            type="text"
            name="guests"
            id="guests"
            placeholder="Guests"
            className="contact-form_input"
          />
          <button className="btn-cta uppercase mt-2 tracking-wide">
            Search
          </button>
        </form>
      </div>
      {/* Login Form */}
      <div className="w-full mt-10 flex flex-col gap-8 px-8">
        <form className="w-full flex flex-col text-sm">
          <input
            type="text"
            name="email"
            id="email"
            placeholder="Username"
            required
            className="
            contact-form_input placeholder:font-bold"
          />
          <input
            type="text"
            name="password"
            id="password"
            placeholder="Password"
            className="contact-form_input"
          />
          <button className="btn-cta uppercase mt-2 tracking-wide">
            Login
          </button>
        </form>
        <div className="w-full py-4 text-center">
          <span className="text-xs text-gray-500 p-1">
            <Link href="/user/signup" className="pr-1 hover:underline">
              Dont have an Account?
            </Link>
            <Link href="/user/signin" className="">
              Forgot Password?
            </Link>
          </span>
        </div>
      </div>
      {/* Latest Rentals */}
      <div className="w-full mt-2 flex flex-col px-8 sm:px-2">
        <h4>Latest Rentals</h4>
        {products.slice(0,3).map(({title, address, image, price, id}) => {
          return(
            <div key={id}  className="w-full mt-2 flex sm:items-center gap-2">
              <div className="w-full h-full object-center rounded-lg overflow-hidden">
                <Image 
                src={image}
                width={70}
                height={70}
                alt={title} 
                className="w-[70px] max-h-[140px] sm:max-h-[70px] object-center rounded-lg overflow-hidden"/>
              </div>
              <div className="flex flex-col w-full">
                <p className="text-lg sm:text-sm">{title}</p>
                <span className="text-sm text-gray-400">{address}</span>
                <span className="flex items-end text-md text-red-600">${price}
                  <p className="text-xs text-gray-400">/night</p>
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
};