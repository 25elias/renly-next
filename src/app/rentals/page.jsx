import React from 'react'
import RentPage from '@/components/rentals/RentPage';
import Footer from '@/components/footer/Footer';

const RentalsPage = () => {
  return (
    <div>
      <div className='wrapper py-12'>
        <RentPage />
      </div>
      <Footer />
    </div>
  )
};

export default RentalsPage;