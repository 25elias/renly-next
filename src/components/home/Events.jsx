import products from "../../../public/api/products";


const homeEvents = [
    {title:"Hulhule", image:"/man_dp1.jpg"},
    {title:"Hulhumale", image:"/man_dp2.jpg"},
    {title:"Male", image:"man_dp3.jpg"},
    {title:"Vilmale", image:"/girl_dp1.jpg"},
    {title:"Thilafushi", image:"/girl_db3.jpg"},
];


export default function Events() {
  return (
    <div className="py-12 wrapper h-full space-y-8">
       <Headlines />

       <div className="py-8 post justify-center sm:justify-around" >
          {products.slice(4,10).map(({image, category}) => {
            return(
                    <div className="relative">
                        <div className="w-full h-full rounded-lg overflow-hidden">
                            <img className="min-w-[280px] max-w-[280px] min-h-[350px] rounded-lg cover overflow-hidden" src={image} alt={category} />
                        </div>
                        <span className="absolute bottom-4 left-4 text-lg text-white">{category}</span>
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
      <p className="uppercase text-xs text-gray-800 text-center">Descovering paradise in maldives island</p>
      <p className="text-2xl text-gray-900 tracking-wide capitalize text-center mb-8 mt-4">Find your ideal maldives area</p>
    </div>
  );
};
