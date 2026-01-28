import React from 'react'
import { FaDesktop, FaEnvelope, FaHouse, FaMobileButton, FaPhone, FaS } from 'react-icons/fa6';

export default function Contact() {

    const contacts = [
        {icon: <FaHouse />, info: "Bole, Addis Ababa Ethiopia"},
        {icon: <FaPhone />, info: "Lafto, Addis Ababa Ethiopia"},
        {icon: <FaMobileButton />, info: "Arada, Adama Ethiopia"},
        {icon: <FaEnvelope />, info: "Diredawa, Ethiopia"},
        {icon: <FaS />, info: "Shagar Addis Ababa, Ethiopia"},
        {icon: <FaDesktop />, info: "Bishoftu, Ethiopia"},
    ]

  return (
    <div className=''>
      <h4>Contact us</h4>
      <div className='flex flex-col gap-4 pt-4'>
        {
            contacts.map((contact) => {
                return (
                    <div className='flex gap-2'>
                        {contact.icon}
                        <p className='text-sm text-gray-700 font-normal '>{contact.info}</p>
                    </div>

                )
            })
        }
        </div>
    </div>
  );
};
