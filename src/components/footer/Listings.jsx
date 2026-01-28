import React from 'react'

export default function Listings() {
  return (
    <div className=''>
        <h4>Our Listings</h4>
        <div className='flex flex-col xs:flex-row md:flex-col gap-4'>
          <div className='space-y-2 mt-4'>
            <p className='text-sm text-gray-700 font-normal '>Entire home - 9</p>
            <p className='text-sm text-gray-700 font-normal '>Private room - 2</p>
            <p className='text-sm text-gray-700 font-normal '>Shared room - 6</p>
          </div>
          <div className='flex flex-col gap-4 mt-10'>
            <h4 className='p-0'>Change currency</h4>
            <select name="currency" id="currency"
            className='w-[140px] md:w-full h-[35px] border border-gray-300 bg-slate-100 text-sm text-gray-900 font-semibold py-1 px-4'>
              $
              </select>
          </div>
        </div>
    </div>
  )
}
