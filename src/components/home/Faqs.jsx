'use client';
import { useState } from 'react';
const faqs = [
 {
   question: "What is Next.js?",
   answer: "Next.js is a React framework that enables server-side rendering and static site generation for high-performance web apps."
 },
 {
   question: "How do I use Tailwind CSS with Next.js?",
   answer: "You can initialize it via 'npx tailwindcss init' and configure your content paths in the config file."
 }
];
export default function FAQ() {
 const [activeIndex, setActiveIndex] = useState(null);
 const toggleFAQ = (index) => {
   setActiveIndex(activeIndex === index ? null : index);
 };
 return (
   <div className="wrapper py-12">
    <Headlines />
     <div className="space-y-4">
       {faqs.map((faq, index) => (
         <div key={index} className={`p-4 rounded-xl ${activeIndex === index ? 'bg-green-800 text-white' : 'bg-white text-black/80 font-bold'}`}>
           <button
             className="w-full flex justify-between items-center gap-3 text-left focus:outline-none"
             onClick={() => toggleFAQ(index)}
           >
             <span className='text-sm  font-bold tracking-wide'>{faq.question}</span>
             <span className={`transform transition-transform duration-300 
             ${activeIndex === index ? 'rotate-180' : '' }`}> ▼ 
</span>
           </button>
           {activeIndex === index && (
             <div className="mr-2 text-sm mt-2 text-white/90 font-semibold tracking-wider transition-all duration-300">
               {faq.answer}
             </div>
           )}
</div>
))}
</div>
</div>
);
}


// Headline
export function Headlines(){
  return(
    <div className="text-center mb-4">
      <p className="capitalize text-xs text-black/70 font-semibold tracking-wider mb-2">FAQS</p>
      <h2 className="text-black/90 font-bold tracking-wide text-center">Questions? <span className="text-green-800">Look hear</span> </h2>
    </div>
  );
};
