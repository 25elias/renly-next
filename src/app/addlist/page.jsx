import AddNewList from '@/components/addlist/AddNewList';
import Footer from '@/components/footer/Footer';
import React from 'react'


function Addlist() {
  return (
    <div>
      <div className='wrapper py-12'>
        <AddNewList />
      </div>
        <Footer />
    </div>
  )
}

export default Addlist;