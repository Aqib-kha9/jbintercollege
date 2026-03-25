"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";

export default function Facilities() {
  return (
    <section className="relative w-full py-16 lg:py-24 bg-background overflow-hidden uppercase font-heading">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-6 relative z-10">
        
        {/* ── Branded Header (Aligned to site-wide style) ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 lg:mb-20">
          <div className="flex flex-col items-start space-y-8">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-foreground/40 fill-foreground/10" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/40">WORLD-CLASS CAMPUS</span>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl lg:text-7xl font-black tracking-tighter text-foreground leading-[0.9]"
            >
              Exceptional <br />
              <span className="text-secondary italic font-light lowercase">learning </span>Facilities
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="relative lg:pb-4 border-l-4 border-secondary pl-6 max-w-[450px]"
          >
            <p className="text-sm lg:text-base text-foreground/60 leading-relaxed font-bold normal-case italic">
              &ldquo;Everything your child needs to thrive — academically and personally. Discover spaces designed to inspire innovation.&rdquo;
            </p>
          </motion.div>
        </div>

        {/* ── Asymmetric Editorial Bento Grid ── */}
        <div className="flex flex-col gap-4 lg:gap-6 w-full">
          
           {/* TOP ROW: Single Featured item */}
           <div className="flex flex-col gap-4 lg:gap-6 h-auto lg:h-[600px]">
             {/* Science Lab (Newly Featured) */}
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.1 }}
               className="w-full h-[400px] lg:h-full relative rounded-[2rem] lg:rounded-[3rem] overflow-hidden group cursor-pointer shadow-2xl"
               style={{ willChange: "transform" }}
             >
               <video 
                 src="/images/89066-613200185.mp4" 
                 poster="/images/classroom.png" // Using existing image as poster
                 autoPlay loop muted playsInline 
                 className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale-[0.3] group-hover:grayscale-0" 
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
               
               <div className="absolute top-6 right-6 md:top-8 md:right-8 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover:bg-primary group-hover:border-primary transition-colors duration-500 shadow-xl">
                  <ArrowRight className="w-5 h-5 text-white -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
               </div>

               <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 pr-8">
                 <div className="flex items-center gap-3 mb-4">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                    </span>
                    <span className="text-[10px] text-white font-black tracking-[0.3em]">FEATURED LAB</span>
                 </div>
                 <h3 className="text-white text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-4 leading-none">Advanced <br /> <span className="text-secondary italic font-light lowercase">science </span>Lab</h3>
                 <p className="text-white/60 text-xs md:text-sm font-bold tracking-widest">PRACTICAL EXPERIMENTATION & DISCOVERY</p>
               </div>
             </motion.div>
           </div>

           {/* BOTTOM ROW: 3 items */}
           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 h-auto lg:h-[400px]">
              
              {[
                { title: "Modern", highlight: "digital", suffix: "Library", sub: "EXPANSIVE KNOWLEDGE BASE", vid: "/images/123514-728292574_medium.mp4", poster: "/images/hero.png" },
                { title: "High-Tech", highlight: "computer", suffix: "Lab", sub: "CODING & DIGITAL LITERACY", vid: "/images/183108-870151713.mp4", poster: "/images/classroom.png" },
                { title: "Olympic", highlight: "sports", suffix: "Playground", sub: "PHYSICAL DEVELOPMENT", vid: "/images/262464_medium.mp4", poster: "/images/students.png" },
              ].map((f, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                  className="h-[300px] lg:h-full relative rounded-[2rem] lg:rounded-[3rem] overflow-hidden group cursor-pointer shadow-lg"
                  style={{ willChange: "transform" }}
                >
                  <video 
                     src={f.vid} 
                     poster={f.poster}
                     autoPlay loop muted playsInline 
                     className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale-[0.5] group-hover:grayscale-0" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-90" />
                  
                  <div className="absolute top-6 right-6 w-8 h-8 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover:bg-primary transition-colors duration-500">
                     <ArrowRight className="w-3.5 h-3.5 text-white -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                  </div>

                  <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 pr-6">
                    <h3 className="text-white text-3xl font-black tracking-tighter mb-2 leading-[0.9]">{f.title} <br /> <span className="text-primary italic font-light lowercase">{f.highlight} </span>{f.suffix}</h3>
                    <span className="text-white/40 text-[9px] font-bold tracking-[0.2em]">{f.sub}</span>
                  </div>
                </motion.div>
              ))}

           </div>

        </div>
      </div>
    </section>
  );
}
