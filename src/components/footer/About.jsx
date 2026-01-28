import React from 'react'
import socials from '../socials';

export default function About() {



  return (
    <div className=''>
        <h4>About</h4>
        <div>
            <p className='text-sm text-gray-700 font-normal py-3'>Alias praesentium beatae aliquid enim, reiciendis unde id est vel error eveniet corrupti illo. Quia nisi unde totam eos quaerat cumque perferendis.</p>
            <p className='text-sm text-gray-700 font-normal'>Nam necessitatibus velit quia? Iusto, dolore sequi? Nobis consequatur a voluptas cumque maiores voluptate odio, quo velit veniam labore, tempore ea? Asperiores!</p>
        </div>
        <div className='flex flex-wrap items-center gap-2 pt-4'>
        {
            socials.map((social, idx) => {
                return (
                    <ul key={idx}>
                        <li className="p-2 bg-blue-300 rounded-full">{social.icon}</li>
                    </ul>

                );
            })
        }
        </div>
    </div>
  );
};
