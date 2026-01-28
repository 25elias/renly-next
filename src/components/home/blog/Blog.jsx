import Image from "next/image";
import Link from "next/link";


export default function Blog({blog, idx}) {
    return(
            <div key={idx} className="">
                <div className=" rounded-md">
                    <Image 
                    width={250}
                    height={200}
                    className="w-[250px] min-h-[200px] max-h-[200px] rounded-md overflow-hidden" 
                    src={blog.image} 
                    alt={blog.title} />                            
                </div>
                <div className="w-full pr-4">
                    <Link href={blog.path} className="flex items-center pt-2">
                        {blog.title}
                    </Link>
                    <p className="text-xs truncate-1 tracking-wide pt-1">{blog.content}</p>
                    <p className="text-xs text-slate-400 pt-2 tracking-wide">Pulished on {blog.published_date}</p>
                </div>
            </div>
    )
}