import Link from "next/link";
import blogs from "../../../../public/api/blogs";
import Blog from "./Blog";


export default function Blogs() {
    return(
        <div className="wrapper h-full py-12">
            <div className="">
                <Headlines />
                <div className="w-full post lg:gap-10 gap-4 mt-4">
                    {blogs.slice(0,3).map((blog, idx) => 
                        <Blog  key={idx} blog={blog} />
                    )}
                </div>
            </div>
        </div>
    );
};

// Headline
export const Headlines = () => {
  return(
    <div>
      <span className="text-sm font-medium text-black/60 ">News &amp; Blogs</span>
        <div className="flex items-end justify-between gap-4">
            <h3 className="text-black tracking-wide capitalize my-4 sm:mb-8 sm:leading-10">Our latest <br /> <span className="text-green-800">news &amp; Blogs</span></h3>
            <Link href="/" className='btn-cta mb-3'>View all blogs</Link>

        </div>
    </div>
  );
}