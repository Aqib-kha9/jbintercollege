"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { useState } from "react";

const testimonials = [
  { 
    name: "Zaid Khan", 
    role: "Software Engineer, Google", 
    location: "Bangalore, India",
    quote: "J.B Inter Collage didn't just give me books; it gave me the logical foundations that now power my career in global tech. I'll always be a student of J.B Inter Collage at heart.",
    img: "/images/alumni_1.png" 
  },
  { 
    name: "Sana Malik", 
    role: "Resident Doctor", 
    location: "Delhi, India",
    quote: "The empathy and ethics taught here are what I carry into my medical practice daily. It's more than a school; it's a moral compass that guides my every decision.",
    img: "/images/alumni_2.png" 
  },
  { 
    name: "Amit Sharma", 
    role: "Founder, TechFlow", 
    location: "Mumbai, India",
    quote: "Confidence is the greatest asset J.B Inter Collage gave me. It's the reason I dared to dream big and build something of my own from the ground up.",
    img: "/images/alumni_3.png" 
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-12 lg:py-16 bg-background border-t border-foreground/5 overflow-hidden font-heading lowercase">
      <div className="container mx-auto px-2 lg:px-3 max-w-[1400px]">
        
        {/* ── Branded Header (Normalized Header) ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-8 px-2">
          <div className="flex flex-col items-start space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary/40 fill-primary/10" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/40 uppercase">ALUMNI SUCCESS</span>
            </div>

            {/* Maximum Visibility Header Theme (Primary) */}
            <h2 className="text-3xl lg:text-5xl font-bold tracking-tighter text-foreground leading-tight normal-case">
              Voices of <span className="text-primary italic font-medium opacity-100">Legacy ✦</span>
            </h2>
          </div>
        </div>

        {/* ── Layered Cinematic Showcase ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center relative px-4">
          
          {/* Left Column: Portrait */}
          <div className="lg:col-span-5 px-2">
             <div className="relative group">
                {/* Decorative Frame Behind Portrait */}
                <div className="absolute -inset-4 border border-primary/5 rounded-[3rem] lg:rounded-[4rem] group-hover:scale-[1.02] transition-transform duration-700" />
                <div className="absolute -inset-1 border border-primary/10 rounded-[2.5rem] lg:rounded-[3.5rem]" />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={current}
                    initial={{ opacity: 0, scale: 0.98, x: -10 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 1.02, x: 10 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="relative w-full aspect-[4/4] lg:aspect-[3/3.2] rounded-[2rem] lg:rounded-[3rem] overflow-hidden shadow-2xl bg-foreground/5 z-10"
                  >
                    <Image 
                       src={testimonials[current].img} 
                       alt={testimonials[current].name} 
                       fill 
                       className="object-cover group-hover:scale-105 transition-transform duration-1000" 
                    />
                  </motion.div>
                </AnimatePresence>
             </div>
          </div>

          {/* Right Column: Narrative Quote & Authorship */}
          <div className="lg:col-span-7 flex flex-col justify-center">
             <AnimatePresence mode="wait">
               <motion.div
                 key={current}
                 initial={{ opacity: 0, x: 15 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: -15 }}
                 transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                 className="relative"
               >
                 {/* Maximum Visibility Quote Split (Themed) */}
                 <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter leading-[1] text-foreground mb-10 normal-case">
                    <span className="relative">
                      &ldquo;{testimonials[current].quote.split(" ").slice(0, Math.ceil(testimonials[current].quote.split(" ").length / 1.8)).join(" ")}
                    </span>
                    <span className="text-primary/100 italic font-medium">
                      {" " + testimonials[current].quote.split(" ").slice(Math.ceil(testimonials[current].quote.split(" ").length / 1.8)).join(" ")}&rdquo;
                    </span>
                 </h3>

                 {/* Authorship Row */}
                 <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 border-t border-foreground/10 pt-12">
                    <div className="space-y-3">
                       <h4 className="text-2xl md:text-3xl font-black text-foreground tracking-tighter uppercase leading-none">
                         {testimonials[current].name}
                       </h4>
                       <div className="flex items-center gap-4">
                         <span className="w-12 h-[2px] bg-primary" />
                         <p className="text-[10px] md:text-xs font-black tracking-[0.3em] text-foreground/70 uppercase">
                           {testimonials[current].role} <span className="mx-2 opacity-50">✦</span> {testimonials[current].location}
                         </p>
                       </div>
                    </div>

                    {/* Navigation Cluster (Themed) */}
                    <div className="flex items-center gap-4">
                      <button 
                        onClick={prev} 
                        className="w-14 h-14 rounded-full border border-foreground/10 flex items-center justify-center text-foreground hover:bg-foreground hover:text-background transition-all"
                      >
                        <ArrowLeft className="w-5 h-5 stroke-[1.5]" />
                      </button>
                      <button 
                         onClick={next} 
                         className="w-15 h-15 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:scale-105 transition-all shadow-2xl shadow-primary/20 group"
                      >
                         <ArrowRight className="w-6 h-6 stroke-[2] group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                 </div>
               </motion.div>
             </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
