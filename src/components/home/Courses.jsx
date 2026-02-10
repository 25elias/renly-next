import Course from "./Course";

const houses = [
    {title: "Recliner chair wood", image:"/sofa_leather-01.png", path:"/", content:"Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum", year:"3", credit:"3hr"},
    {title: "Recliner chair wood", image:"/sofa_leather-01.png", path:"/", content:"Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum", year:"2", credit:"3hr"},
    {title: "Recliner chair wood", image:"/sofa_leather-01.png", path:"/", content:"Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum", year:"1", credit:"3hr"},
    {title: "Recliner chair wood", image:"/sofa_leather-01.png", path:"/", content:"Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum", year:"1", credit:"3hr"},
    {title: "Recliner chair wood", image:"/sofa_leather-01.png", path:"/", content:"Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum", year:"1", credit:"3hr"},
];


export default function() {
    return(
        <div className="mt-3 flex gap-4 overflow-x-scroll scrollbar-hover pb-2">
            {houses.map((house, idx) => 
                <Course  key={idx} house={house} />
            )}
        </div>
    )
};