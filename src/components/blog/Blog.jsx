import Link from "next/link";
import { FaStar } from "react-icons/fa6";

export default function Blog({blog}) {
    return(
            <div className="w-[250px]">
                <div className="lg:w-[270px] h-[160px] w-[250px] rounded-md">
                    <img className="w-full h-full rounded-md overflow-hidden" src={blog.image} alt={blog.title} />                            
                </div>
                <div className="w-full">
                    <Link href={blog.path} className="flex items-center pt-2">
                        {blog.title}
                    </Link>
                    <p className="text-xs truncate-1 tracking-wide pt-1">{blog.content}</p>
                    <p className="text-xs text-slate-400 pt-2 tracking-wide">Pulished on {blog.published}</p>
                </div>
            </div>
    )
}