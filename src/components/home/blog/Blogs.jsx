import blogs from "../../../../public/api/blogs";
import Blog from "./Blog";

// const blogs = [
//     {title: "Web Design", 
//         image:"/post-2.jpg", 
//         path:"/", 
//         content:"Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum", 
//         published:"November 01, 2025"},
//     {title: "Object Oreinted Programming", 
//         image:"/post-5.jpg", 
//         path:"/", 
//         content:"Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum", 
//         published:"August 22, 2025"},
//     {title: "Database System", 
//         image:"/post-2.jpg", 
//         path:"/", 
//         content:"Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum", 
//         published:"January 10, 2025"},
//     {title: "Database System", 
//         image:"/post-2.jpg", 
//         path:"/", 
//         content:"Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum", 
//         published:"April 31, 2025"},
//     {title: "Database System", 
//         image:"/post-2.jpg", 
//         path:"/", 
//         content:"Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum", 
//         published:"October 31, 2025"},
// ];


export default function Blogs() {
    return(
        <div className="wrapper h-full py-12">
            <div className="">
                <div className="w-full post lg:gap-10 gap-4 mt-2">
                    {blogs.slice(0,4).map((blog, idx) => 
                        <Blog  key={idx} blog={blog} />
                    )}
                </div>
            </div>
        </div>
    )
};

