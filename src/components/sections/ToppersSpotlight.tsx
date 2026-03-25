"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Play, Sparkles, ArrowRight } from "lucide-react";

export default function ToppersSpotlight() {
  const toppers = [
    { name: "Rahul Sharma", rank: "02", score: "97.2%", cls: "Class 7", role: "Class Topper", image: "/images/classroom.png" },
    { name: "Sara Ahmed", rank: "03", score: "96.8%", cls: "Class 8", role: "School Runner-up", image: "/images/hero.png" },
    { name: "Aryan Gupta", rank: "04", score: "95.5%", cls: "Class 6", role: "Class Topper", image: "/images/students.png" },
  ];

  return (
    <section className="relative w-full py-24 lg:py-32 bg-background overflow-hidden uppercase font-heading">

      {/* ── Branded Header (Aligned to site-wide style) ── */}
      <div className="max-w-[1400px] mx-auto px-2 lg:px-3 relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 lg:mb-20">
          <div className="flex flex-col items-start space-y-8">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-foreground/40 fill-foreground/10" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/40">HALL OF FAME</span>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl lg:text-7xl font-black tracking-tighter text-foreground leading-[0.9]"
            >
              Outstanding <br />
              <span className="text-secondary italic font-light lowercase">academic </span>Toppers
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
              &ldquo;More than just scores, we celebrate the relentless pursuit of greatness. Hear from our top achievers and discover what it takes to lead.&rdquo;
            </p>
          </motion.div>
        </div>

        {/* ── Cinematic Roster & Video Layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-stretch">
          
          {/* Left Column: Cinematic Video Player (Spans 7 cols) */}
          <div className="lg:col-span-7 relative group cursor-pointer flex flex-col justify-center">
             <motion.div 
               initial={{ opacity: 0, scale: 0.98 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true, amount: 0.1 }}
               transition={{ duration: 0.8 }}
               className="relative w-full aspect-video lg:aspect-[16/10] rounded-[2rem] lg:rounded-[3rem] overflow-hidden"
               style={{ willChange: "transform" }}
             >
                <Image 
                  src="/images/iqra_student_centerpiece.png" 
                  alt="Student Interview Video" 
                  fill 
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Cinematic Overlays */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
                
                {/* Massive Play Button */}
                <div className="absolute inset-0 m-auto w-24 h-24 md:w-32 md:h-32 rounded-full backdrop-blur-md bg-white/10 border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-[0_0_50px_rgba(255,255,255,0.1)]">
                   <div className="w-14 h-14 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center shadow-2xl">
                      <Play className="w-6 h-6 md:w-8 md:h-8 text-black fill-black ml-1.5 md:ml-2" />
                   </div>
                </div>

                {/* Video Info Overlay */}
                <div className="absolute top-6 left-6 md:top-8 md:left-8 px-4 py-2 bg-black/50 backdrop-blur-md rounded-full border border-white/10">
                   <div className="flex items-center gap-3">
                     <span className="relative flex h-2 w-2">
                       <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                       <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                     </span>
                     <span className="text-[10px] text-white font-black tracking-widest mt-0.5">EXCLUSIVE INTERVIEW</span>
                   </div>
                </div>

                <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8">
                   <h3 className="text-white text-3xl md:text-5xl font-black tracking-tighter mb-2 leading-none">Ayesha's Journey <br /> <span className="text-primary italic font-light lowercase">to </span>98.5%</h3>
                   <p className="text-white/60 text-[10px] md:text-xs font-bold tracking-widest">3:45 MIN WATCH · CLASS 8 SCHOOL TOPPER 2024</p>
                </div>
             </motion.div>

             {/* Faltu/Abstract decorative element behind video */}
             <div className="absolute -z-10 -bottom-10 -right-10 w-64 h-64 bg-secondary/30 rounded-full blur-[100px]" />
          </div>

          {/* Right Column: High-End Text Roster (Spans 5 cols) */}
          <div className="lg:col-span-5 gap-6 flex flex-col justify-center mr-2">
            
            <h4 className="text-[10px] sm:text-xs font-black tracking-[0.3em] text-foreground/40 mb-8 flex items-center gap-4">
              <span className="w-8 h-[2px] bg-secondary" /> TOP PERFORMERS
            </h4>
            
            <div className="flex flex-col border-t border-foreground/10">
              {toppers.map((t, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex flex-col sm:flex-row sm:items-center justify-between py-6 md:py-8 border-b border-foreground/10 group cursor-pointer hover:bg-foreground/[0.02] -mx-4 px-4 rounded-2xl transition-all duration-300"
                  style={{ willChange: "transform" }}
                >
                   <div className="flex items-center gap-4 md:gap-6 mb-4 sm:mb-0">
                      <span className="text-xs md:text-sm font-black text-foreground/20 italic w-4 transform group-hover:-translate-y-1 transition-transform">
                        {t.rank}
                      </span>
                      
                      {/* Avatar added per user request */}
                      <div className="relative w-12 h-12 md:w-16 md:h-16 rounded-[1rem] overflow-hidden shrink-0 border border-foreground/10 shadow-sm transition-transform duration-500 group-hover:scale-105 group-hover:rotate-1">
                         <Image 
                           src={t.image} 
                           alt={t.name} 
                           fill 
                           sizes="64px"
                           className="object-cover" 
                         />
                      </div>

                      <div className="flex flex-col ml-2">
                         <h4 className="text-2xl md:text-3xl font-black text-foreground tracking-tighter group-hover:italic group-hover:text-primary transition-all duration-300 origin-left transform group-hover:scale-105 leading-none">
                           {t.name}
                         </h4>
                         <span className="text-[9px] md:text-[10px] text-foreground/40 font-bold tracking-widest mt-2 uppercase flex items-center gap-2">
                           <span className="w-0 overflow-hidden group-hover:w-4 h-[1px] bg-secondary transition-all duration-500" />
                           {t.cls} • {t.role}
                         </span>
                      </div>
                   </div>
                   
                   <div className="text-right shrink-0 self-end sm:self-auto ml-16 sm:ml-0">
                      <span className="text-3xl md:text-4xl font-black text-foreground/20 group-hover:text-foreground transform group-hover:scale-110 origin-right transition-all duration-300 inline-block leading-none">
                        {t.score}
                      </span>
                   </div>
                </motion.div>
              ))}
            </div>

            <motion.button 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-12 bg-primary text-primary-foreground text-[10px] font-black tracking-widest px-8 py-4 rounded-full hover:scale-105 transition-transform shadow-xl shadow-primary/20 flex items-center gap-3 uppercase w-fit"
            >
              EXPLORE HALL OF FAME <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>

      </div>
    </section>
  );
}
