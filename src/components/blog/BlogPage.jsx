import Link from "next/link";
import React from "react";

export default function BlogPage() {
  const BlogPage = () => {
    return (
      <div className="w-[280px] flex flex-col gap-4 bg-slate-100 rounded-2xl px-8">
        <div className="w-full mt-10">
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

        <div className="w-full mt-10">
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
        </div>
        <div>
          <span className="text-xs text-gray-500 text-center">
            <Link href="/" className="pr-2 text-center">
              Dont have an Account?
            </Link>
            <Link href="/" className="text-center">
              Forgot Password?
            </Link>
          </span>
        </div>
      </div>
    );
  };

  return (
    <div>
      <BlogPage />
    </div>
  );
}



export function SideForm() {
  return (
    <div className="w-[380px] flex flex-col items-right gap-4 bg-slate-100 rounded-2xl px-8">
      <div className="w-full mt-10">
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

      <div className="w-full mt-10">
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
      </div>
      <div>
        <span className="text-xs text-gray-500 text-center">
          <Link href="/user/signup" className="pr-2 text-center">
            Dont have an Account?
          </Link>
          <Link href="/user/signin" className="text-center">
            Forgot Password?
          </Link>
        </span>
      </div>
    </div>
  );
}
