"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";

export default function PrincipalMessage() {
  return (
    <section className="relative w-full py-16 lg:py-24 px-2 lg:px-3 bg-background overflow-hidden uppercase font-heading">
      
      {/* ── Background Decorative Elements ── */}
      <div className="absolute left-[-5%] top-[20%] w-[40%] aspect-square bg-[#E6D9C8]/40 rounded-full -z-10 blur-[120px] opacity-30" />
      <div className="absolute right-[-10%] bottom-[10%] w-[35%] aspect-square bg-primary/5 rounded-full -z-10 blur-[100px]" />

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        
        {/* ── Left: Image (Matched exactly to WhyChooseUs style) ── */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full aspect-[4/3] rounded-[2rem] lg:rounded-[3rem] overflow-hidden shadow-2xl group"
        >
          <Image 
            src="/images/iqra_principal_portrait.png" 
            alt="Principal Mr. Rajesh Sharma"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            priority
          />
          {/* Internal Legacy Badge matching standard styles */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6 lg:p-10 pointer-events-none">
            <div className="flex flex-col">
               <span className="text-white font-black text-2xl lg:text-4xl tracking-tighter uppercase leading-none">15+ YEARS</span>
               <span className="text-white/60 text-[10px] uppercase tracking-[0.2em] font-bold mt-2">Academic Leadership</span>
            </div>
          </div>
        </motion.div>

        {/* ── Right: Content (Matched exactly to Hero & WhyChooseUs style) ── */}
        <div className="flex flex-col items-start space-y-8">
           
           <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-foreground/40 fill-foreground/10" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/40">PRINCIPAL&apos;S VISION</span>
           </div>
           
           <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-4xl lg:text-7xl font-black tracking-tighter text-foreground leading-[0.9]"
           >
             Shaping the <br />
             <span className="text-primary italic font-light lowercase">future of </span>Youth
           </motion.h2>

           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="relative pl-6 py-2 border-l-4 border-primary"
           >
              <p className="text-sm lg:text-base text-foreground/60 max-w-lg leading-relaxed font-bold normal-case italic">
                &ldquo;Engineering the future of youth with absolute moral precision and academic excellence. Our commitment lies in nurturing seeds into blossoms.&rdquo;
              </p>
           </motion.div>

           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="flex flex-col md:flex-row items-start md:items-center gap-8 w-full border-t border-foreground/5 pt-8"
           >
              <div className="flex flex-col">
                 <span className="text-2xl lg:text-3xl font-black tracking-tighter text-foreground">MR. RAJESH SHARMA</span>
                 <span className="text-[10px] font-black tracking-[0.2em] text-foreground/40 mt-1">Principal & Director</span>
              </div>
              
              <button className="md:ml-auto bg-primary text-primary-foreground text-[10px] font-black tracking-widest px-8 py-4 rounded-full hover:scale-105 transition-transform shadow-xl shadow-primary/20 flex items-center gap-3">
                 EXPLORE VISION <ArrowRight className="w-3.5 h-3.5" />
              </button>
           </motion.div>
        
        </div>
      </div>
    </section>
  );
}
