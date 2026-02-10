import React from 'react'
import socials from '../socials';
import { FaFacebookF } from 'react-icons/fa6';



export default function About() {


  return (
    <div className=''>
        <div className='flex items-center gap-2'>
            <FaFacebookF className='min-w-9 min-h-9 bg-yellow-300 text-black p-2 rounded-full' />
            <h4 className='text-lg text-white font-bold tracking-widest'>Furniture.</h4>
        </div>
        <p className='text-sm text-white/80  font-medium py-3 mt-3'>Alias praesentium beatae aliquid enim, reiciendis unde id est vel error eveniet corrupti illo. Quia nisi unde totam eos quaerat cumque perferendis.</p>
        <div className='flex flex-wrap items-center gap-2 pt-4'>
        {
            socials.slice(0,5).map((social, idx) => {
                return (
                    <ul key={idx}>
                        <li className="p-1 bg-green-600 rounded-full text-white drop-shadow-2xl drop-shadow-yellow-300">{social.icon}</li>
                    </ul>

                );
            })
        }
        </div>
    </div>
  );
};
