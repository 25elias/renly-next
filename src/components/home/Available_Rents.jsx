import Image from "next/image";
import products from "../../../public/api/products";


export default function Availables() {
  return (
    <div className="wrapper py-24 w-full h-full space-y-8">
       <Headlines />

       <div className="py-8 flex itmes-center gap-4 overflow-x-scroll" >
          {products.slice(1,8).map(({image, sub_category}) => {
            return(
                    <div className="">
                        <div className="w-full h-full rounded-lg mb-2">
                            <img className="min-w-[200px] max-w-[200px] h-[380px] rounded-lg cover" src={image} alt={sub_category} />
                        </div>
                        <span className="text-md text-gray-900 font-medium tracking-wider">{sub_category}</span>
                    </div>
            )
        })}
       </div>
    </div>
  );
};


// Headline
export function Headlines(){
  return(
    <div>
      <p className="uppercase text-xs text-gray-800 text-center">Variety of properties available for rent</p>
      <p className="text-2xl text-gray-900 tracking-wide capitalize text-center mb-8 mt-4">What type of properties to rent</p>
    </div>
  );
};
