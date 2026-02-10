import Course from "./Course";

const houses = [
    {title: "Recliner chair wood", image:"/sofa_leather-01.png", path:"/", price:"3", offer:"3hr"},
    {title: "Recliner chair wood", image:"/sofa_leather-01.png", path:"/", price:"2", offer:"3hr"},
    {title: "Recliner chair wood", image:"/sofa_leather-01.png", path:"/", price:"1", offer:"3hr"},
    {title: "Recliner chair wood", image:"/sofa_leather-01.png", path:"/", price:"1", offer:"3hr"},
    {title: "Recliner chair wood", image:"/sofa_leather-01.png", path:"/", price:"1", offer:"3hr"},
];


export default function() {
    return(
        <div className="wrapper mt-3 flex gap-4 overflow-x-scroll scrollbar-hover pb-2">
            {houses.map((house, idx) => 
                <Course  key={idx} house={house} />
            )}
        </div>
    )
};