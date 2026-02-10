import LatestDeals from "./LatestDeals/LatestDeals";
import TopDeals from "./TopDeals/TopDeals";


const DealOfDay = () => {

    return(
        <div>
            <Headlines />
            <TopDeals /> 
            <LatestDeals /> 
        </div>

    );
};

export default DealOfDay;

 // Headline
export const Headlines = () => {
  return(
    <div className="text-center capitalize py-2 mb-2">
      <span className="body-text">Descovering paradise in maldives island</span>
      <h2 className="text-black font-semibold capitalize tracking-wide py-2 my-2">Find your ideal maldives area</h2>
    </div>
  );
};