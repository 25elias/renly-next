import { FaStar, FaAngleLeft, FaAngleRight} from "react-icons/fa6";


export default function Testimonials(){


    // const keyFigures = [
    //     {name:"Felix Edesa", image:"/man_dp1.jpg", title:"Department Head"},
    //     {name:"Felix Edesa", image:"/man_dp2.jpg", title:"Department Head"},
    //     {name:"Felix Edesa", image:"man_dp3.jpg", title:"Department Head"},
    //     {name:"Felix Edesa", image:"/girl_dp1.jpg", title:"Department Head"},
    //     {name:"Felix Edesa", image:"/girl_db3.jpg", title:"Department Head"},
    // ];


  return(
    <div className="w-full h-full bg-slate-200 py-12">
      <div className="wrapper flex flex-col items-center">
        <p className="uppercase text-xs text-gray-800 text-center font-bold">The word is out about maldives</p>
        <p className="max-w-200 mx-auto text-lg text-black tracking-wide mb-8 mt-4 px-16 text-center">Rently has boosted our booking requests by a saggering tenfold to our previous website. We're incredibly greateful.</p>
        
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2 py-2 text-yelow">
            <FaStar className="text-sm text-yellow-400" />
            <FaStar className="text-sm text-yellow-400" />
            <FaStar className="text-sm text-yellow-400" />
            <FaStar className="text-sm text-yellow-400" />
            <FaStar className="text-sm text-yellow-400" />
          </div>
          <p  className="text-md text-gray-900" >Maline Foster</p>
          <span  className="text-sm text-gray-400" >Albania</span>
        </div>
      </div>
    </div>
  );
};