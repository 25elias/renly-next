import Rents from './Rents'
import Pagination from "../Pagination";
import { SideForm } from '../rentdetail/SideForm';
// import { SideForm } from '../blog/BlogPage';



export default function RentPage() {
  return (
    <div className="space-y-8">
        <h3 className="p-0 mt-10">Listing in Entire Home</h3>
        {/* <Catagory /> */}

        <div className=''>
          <Rents />
s        </div>
        <Pagination />
     </div>
  )
};