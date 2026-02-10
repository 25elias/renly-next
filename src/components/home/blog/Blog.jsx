import Image from "next/image";
import Link from "next/link";


export default function Blog({blog, idx}) {
    return(
            <div key={idx} className="">
                <div className=" rounded-xl overflow-hidden">
                    <Image 
                    width={250}
                    height={200}
                    className="h-50 max-h-50 rounded-xl overflow-hidden" 
                    src={blog.image} 
                    alt={blog.title} />                            
                </div>
                <div className="w-full pr-4 mt-2">
                    <span className="flex items-center pt-2 text-md text-black font-semibold tracking-wider">
                        {blog.title}
                    </span>
                    <p className="my-1 leading-5 body-text_sm">{blog.content}</p>
                    <Link href={blog.path} className="text-sm sm:text-xs text-green-950/90 font-semibold capitalize tracking-wider underline underline-offset-4 mt-1 py-1">
                        Read more
                    </Link>
                </div>
            </div>
    )
}