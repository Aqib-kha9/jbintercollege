"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Play, Plus, Camera, Video } from "lucide-react";
import { Button } from "@/components/ui/button";

const galleryItems = [
  {
    id: 1,
    title: "Student Life",
    category: "Students",
    img: "/images/students.png",
    video: "/images/89066-613200185.mp4",
    span: "col-span-2 md:col-span-3 lg:col-span-4 lg:row-span-2", // Full width
    type: "video"
  },
  {
    id: 2,
    title: "Smart Class",
    category: "Learning",
    img: "/images/classroom.png",
    span: "lg:col-span-1 lg:row-span-1",
    type: "video"
  },
  {
    id: 3,
    title: "Main Campus",
    category: "Campus",
    img: "/images/hero.png",
    span: "lg:col-span-2 lg:row-span-1", // Wide
    type: "photo"
  },
  {
    id: 4,
    title: "Sports Meet",
    category: "Events",
    img: "/images/students.png",
    span: "lg:col-span-1 lg:row-span-1",
    type: "photo"
  },
  {
    id: 5,
    title: "Lab Session",
    category: "Science",
    img: "/images/classroom.png",
    span: "lg:col-span-1 lg:row-span-1",
    type: "photo"
  },
  {
    id: 6,
    title: "Art Gallery",
    category: "Creative",
    img: "/images/hero.png",
    span: "lg:col-span-2 lg:row-span-1", // Wide
    type: "photo"
  },
  {
    id: 7,
    title: "Assembly Deck",
    category: "Campus",
    img: "/images/students.png",
    span: "lg:col-span-1 lg:row-span-1",
    type: "photo"
  }
];

export default function Gallery() {
  return (
    <section className="relative w-full py-24 lg:py-32 bg-background overflow-hidden border-t border-foreground/5 font-heading lowercase">
      <div className="container mx-auto px-2 lg:px-3 max-w-[1400px]">
        
        {/* Header (Elite Standard - More Compact) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="flex flex-col items-start space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span className="text-[9px] font-black tracking-[0.4em] text-foreground/40 uppercase">Academy Culture</span>
            </div>
            <h2 className="text-4xl lg:text-7xl font-black tracking-tighter text-foreground leading-[0.85] normal-case">
               Life at <span className="text-secondary italic font-light">J.B Inter </span>Collage
            </h2>
          </div>
          <div className="flex items-center gap-4">
             <div className="hidden lg:flex flex-col items-end mr-6 opacity-40 italic">
                <span className="text-[10px] font-black uppercase tracking-widest">Digital Archive</span>
                <span className="text-[8px] font-bold">Updated weekly with 4K media</span>
             </div>
             <Button variant="outline" className="rounded-full px-8 h-12 text-[10px] font-black uppercase tracking-widest border-foreground/10 hover:bg-foreground hover:text-background transition-all">
                See Full Portal <ArrowRight className="ml-3 h-3.5 w-3.5" />
             </Button>
          </div>
        </div>

        {/* Asymmetric Editorial Bento Grid (Refined Cards) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[200px] lg:auto-rows-[220px] gap-4 lg:gap-5">
           
           {galleryItems.map((item, i) => (
             <motion.div
               key={item.id}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.1 }}
               transition={{ delay: i * 0.05, duration: 0.5 }}
               className={`${item.span} group relative cursor-pointer rounded-[1.5rem] lg:rounded-[2.5rem] overflow-hidden bg-foreground/5 border border-foreground/5 shadow-lg hover:shadow-2xl transition-all duration-500`}
               style={{ willChange: "transform" }}
             >
                   {item.video ? (
                     <video 
                       src={item.video}
                       poster={item.img}
                       autoPlay loop muted playsInline
                       className="absolute inset-0 w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 group-hover:scale-105 transition-transform duration-700"
                     />
                   ) : (
                     <Image 
                       src={item.img} 
                       alt={item.title} 
                       fill 
                       priority={i === 0}
                       sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                       className="object-cover grayscale-[0.3] group-hover:grayscale-0 group-hover:scale-105 transition-transform duration-700" 
                     />
                   )}
                   <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                   
                   {/* Layout Action Badge (From Facilities Style) */}
                   <div className="absolute top-4 right-4 sm:top-6 sm:right-6 lg:top-8 lg:right-8">
                      <div className={`${i === 0 ? 'w-10 h-10 lg:w-16 lg:h-16' : 'w-8 h-8 md:w-10 md:h-10'} rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-primary group-hover:border-primary transition-all duration-500`}>
                         <ArrowRight className={`${i === 0 ? 'w-5 h-5 lg:w-8 lg:h-8' : 'w-4 h-4'} text-white -rotate-45 group-hover:rotate-0 transition-transform duration-500`} />
                      </div>
                   </div>

                   <div className={`absolute left-5 right-5 sm:left-8 sm:right-8 ${i === 0 ? 'bottom-8 lg:bottom-12' : 'bottom-5 sm:bottom-8'}`}>
                      {/* Live Indicator / Category Toggle */}
                      <div className="flex items-center gap-2 mb-4">
                         <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                         </span>
                         <span className={`font-black text-white/60 tracking-[0.2em] uppercase ${i === 0 ? 'text-[10px]' : 'text-[8px]'}`}>
                           {i === 0 ? `FEATURED ${item.category}` : item.category}
                         </span>
                      </div>

                      <h3 className={`font-black text-white tracking-tighter leading-[0.9] normal-case ${i === 0 ? 'text-4xl lg:text-7xl' : 'text-xl lg:text-3xl'}`}>
                         {item.title.split(' ')[0]} <br />
                         <span className="text-secondary italic font-light lowercase">
                            {item.title.split(' ').slice(1).join(' ')}
                         </span>
                      </h3>
                   </div>
              </motion.div>
           ))}

        </div>
      </div>

      {/* Stylized Master CTA Tile (True Full Width Edition) */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="mt-10 px-2 lg:px-3  sm:mt-10"
      >
        <div className="relative w-full h-[160px] rounded-[1.5rem] lg:rounded-[2.5rem] lg:h-[220px] bg-secondary flex items-center justify-between px-4 md:px-6 lg:px-8 overflow-hidden cursor-pointer hover:bg-[#E4F1D6] transition-all duration-700 group">
          <div className="relative z-10 flex flex-col gap-1">
            <span className="text-[8px] font-black text-foreground/40 tracking-[0.4em] uppercase">Archive Portal</span>
            <h5 className="text-2xl lg:text-5xl font-black text-foreground tracking-tighter lowercase italic leading-none">
              100+ Photos <span className="opacity-40">& Videos</span>
            </h5>
          </div>
          
          {/* Plus Button with User-Specified Dual-Green Transition */}
          <div className="relative z-10 w-12 h-12 lg:w-20 lg:h-20 rounded-full bg-secondary text-foreground flex items-center justify-center shadow-2xl group-hover:bg-[#E4F1D6] group-hover:scale-110 transition-all duration-500 border border-foreground/5">
            <Plus className="w-5 h-5 lg:w-8 lg:h-8 group-hover:rotate-180 transition-transform duration-500" />
          </div>

          {/* Abstract Shapes */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-white/10 skew-x-12 translate-x-1/4 group-hover:translate-x-0 transition-transform duration-1000" />
        </div>
      </motion.div>
    </section>
  );
}
