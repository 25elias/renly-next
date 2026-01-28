import Blog from "./Blog";

const blogs = [
    {title: "Web Design", 
        image:"/post-2.jpg", 
        path:"/", 
        content:"Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum", 
        published:"November 01, 2025"},
    {title: "Object Oreinted Programming", 
        image:"/post-5.jpg", 
        path:"/", 
        content:"Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum", 
        published:"August 22, 2025"},
    {title: "Database System", 
        image:"/post-2.jpg", 
        path:"/", 
        content:"Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum", 
        published:"January 10, 2025"},
    {title: "Database System", 
        image:"/post-2.jpg", 
        path:"/", 
        content:"Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum", 
        published:"April 31, 2025"},
    {title: "Database System", 
        image:"/post-2.jpg", 
        path:"/", 
        content:"Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum", 
        published:"October 31, 2025"},
];


export default function Blogs() {
    return(
        <div className="w-full">
            <div className="">
                <Headlines />
                <div className="w-full flex flex-wrap justify-center sm:justify-start lg:gap-10 gap-4 mt-2">
                    {blogs.map((blog, idx) => 
                        <Blog  key={idx} blog={blog} />
                    )}
                </div>
            </div>
        </div>
    )
};


// Headline
export function Headlines(){
  return(
    <div className="md:max-w-[500px] sm:max-w-[280px] py-2">
      <p className="text-sm text-gray-900 tracking-wide">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nesciunt fuga similique voluptas excepturi enim laudantium est facere. A modi numquam quidem dolorum! Repellat aut nam accusamus aspernatur optio vel soluta?</p>
      <p className="text-sm text-gray-900 tracking-wide mt-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Id nihil sequi atque odit voluptatibus, harum enim numquam magnam veritatis consequatur recusandae? At officiis quisquam mollitia numquam et culpa, delectus tempora.</p>
    </div>
  );
};

