
import products from "../../../public/api/products";
import RentCard from "./RentCard";



export default function Rents() {
  return (
    <div className="post">
      {products.splice(0, 6).map((rent, id) => 

        <RentCard key={id} rent={rent} />
      
      )}

    </div>
  );
}
