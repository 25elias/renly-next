import React from "react";

const ContactForm = () => {
  return (
    <div className="wrapper flex flex-col sm:flex-row gap-8 py-24 bg-slate-100 rounded-2xl">
      <div className="flex flex-col w-full px-8">
        <h2 className="text-gray-400 mb-2 capitalize p-0">Contact us we are here</h2>
        <div className="w-full flex flex-col gap-8">
          <div className="flex w-full gap-4">
            <div className="w-[120px] h-[140px]">
              <img src="/profile-1.jpg" alt="" className="w-full h-full" />
            </div>
            <div className="w-full flex flex-col  gap-1 text-sm text-gray-600">
              <h3 className="pb-1 ">Flelix Edesa</h3>
              <p className="pt-4 ">Customer Relations</p>
              <p>+251 90 000 0001</p>
              <p>example@gmail.com</p>
            </div>
          </div>
          <div className="flex w-full gap-4">
            <div className="w-[120px] h-[150px]">
              <img src="/man_dp1.jpg" alt="" className="w-full h-full" />
            </div>
            <div className="w-full flex flex-col  gap-1 text-sm text-gray-600">
              <h3 className="pb-1 ">Darwin Nunez</h3>
              <p className="pt-4 ">Customer Relations</p>
              <p>+251 90 000 0002</p>
              <p>example@gmail.com</p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full mt-20">
        <form className="w-full flex flex-col gap-4 text-sm">
          <input
            type="text"
            name="name"
            id="name"
            placeholder="Enter your full name"
            required
            className="contact-form_input"
          />
          <input
            type="text"
            name="email"
            id="email"
            placeholder="example@email.com*"
            required
            className="
        contact-form_input placeholder:font-bold"
          />
          <input
            type="text-area"
            name="subject"
            id="subject"
            placeholder="Your Subject"
            className="contact-form_input"
          />
          <input
            type="text"
            name="message"
            id="message"
            placeholder="Leave us a message"
            className="contact-form_input mb-4 "
          />

          <button className="btn-cta uppercase mt-8 tracking-wide">
            Send Messages
          </button>
        </form>
      </div>
    </div>
  );
};

const ContactPage = () => {
  return (
    <div className="py-12">
      {/* Contact Form */}
      <ContactForm />
    </div>
  );
};

export default ContactPage;
