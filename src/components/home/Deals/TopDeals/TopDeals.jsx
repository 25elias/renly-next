import Card from "./Card";

const houses = [
    {title: "Recliner chair wood", image:"/chair_02.png", path:"/", content:"Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum", year:"3", credit:"3hr"},
    {title: "Recliner chair wood", image:"/chair_08.png", path:"/", content:"Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum", year:"2", credit:"3hr"},
    {title: "Recliner chair wood", image:"/chair_09.png", path:"/", content:"Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum", year:"1", credit:"3hr"},
    {title: "Recliner chair wood", image:"/chair_06.png", path:"/", content:"Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum", year:"1", credit:"3hr"},
    {title: "Recliner chair wood", image:"/chair_07.png", path:"/", content:"Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum", year:"1", credit:"3hr"},
];


export default function() {
    return(
        <div className="mt-3 flex gap-4 overflow-x-scroll scrollbar-hover pb-2">
            {houses.map((house, idx) => 
                <Card  key={idx} house={house} />
            )}
        </div>
    )
};