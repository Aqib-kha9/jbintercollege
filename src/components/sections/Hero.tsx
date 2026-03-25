"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full pt-24 pb-12 px-2 sm:px-2 lg:px-3 max-w-[1400px] mx-auto overflow-hidden">
      {/* ── Headline + Student Image Row ── */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 lg:gap-6 mb-12 lg:mb-8">
        {/* Original 3-row headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col flex-1 min-w-0 text-center lg:text-left items-center lg:items-start"
        >
          <h1 className="font-heading font-black text-[clamp(2.8rem,12vw,8.5rem)] lg:text-[clamp(3.2rem,9vw,8.5rem)] leading-[0.85] tracking-tighter text-foreground flex flex-col">
            <span className="block">SHAPING</span>
            <span className="flex items-baseline gap-2 lg:gap-4 flex-wrap justify-center lg:justify-start">
              <span>TOMORROW&apos;S</span>
              <span className="italic font-light text-foreground/30 text-[0.65em] tracking-normal">finest</span>
            </span>
            <span className="block">LEADERS.</span>
          </h1>
        </motion.div>

        {/* Student — Premium Edge-Aligned Blocks (Deconstructed Bento) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative shrink-0 w-[280px] sm:w-[320px] lg:w-[420px] h-[320px] sm:h-[350px] lg:h-[370px] mx-auto lg:mx-0 flex items-end justify-center"
        >
          {/* ... (Keep background blocks as is, they scale with the container) ... */}
          <div className="absolute bottom-[5%] right-[5%] w-[75%] h-[60%] rounded-3xl bg-[#E4F1D6] shadow-sm z-0" />
          <div className="absolute top-[10%] right-[10%] w-[35%] h-[70%] rounded-[2rem] bg-secondary opacity-90 z-10" />
          <div className="absolute bottom-[15%] left-[10%] w-[25%] h-[25%] rounded-2xl border-2 border-foreground/10 bg-background/50 backdrop-blur-sm z-10" />

          {/* Student Image */}
          <div className="absolute -inset-x-8 bottom-[5%] -top-16 z-20">
              <Image
                  src="/images/Download from pngedits.com - 4751.png"
                  alt="Iqra School Student"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-contain object-bottom -scale-x-100 drop-shadow-[0_20px_40px_rgba(0,0,0,0.15)]"
              />
          </div>

          {/* Grid Dots */}
          <div className="absolute top-[20%] left-[15%] grid grid-cols-3 gap-3 opacity-20 z-0">
            {Array.from({length: 12}).map((_, i) => (
              <div key={i} className="w-2 h-2 rounded-full bg-foreground" />
            ))}
          </div>
          
          <svg className="absolute top-[5%] right-[25%] w-6 h-6 text-[#F97316] opacity-80 z-20" fill="currentColor" viewBox="0 0 24 24">
            <path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6V5z"/>
          </svg>
        </motion.div>
      </div>

      {/* ── Horizontal Image Band (3 photos) ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 h-auto md:h-[260px] lg:h-[320px] mb-12 lg:mb-8 rounded-[1.5rem] overflow-hidden"
      >
        {/* Panel 1 */}
        <div className="aspect-[4/3] md:aspect-auto rounded-[1.2rem] overflow-hidden bg-accent relative group">
          <Image 
            src="/images/students.png" 
            alt="Students" 
            fill 
            priority
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover mix-blend-multiply opacity-90 group-hover:scale-105 transition-transform duration-700" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
            <div>
              <p className="text-white font-black text-lg leading-tight">Our Students</p>
              <p className="text-white/60 text-[10px] uppercase tracking-wider font-bold">Grades 1–8</p>
            </div>
          </div>
        </div>

        {/* Panel 2 */}
        <div className="aspect-[4/3] md:aspect-auto rounded-[1.2rem] overflow-hidden bg-secondary relative group">
          <Image 
            src="/images/classroom.png" 
            alt="Classroom" 
            fill 
            priority
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover mix-blend-multiply opacity-90 group-hover:scale-105 transition-transform duration-700" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
            <div>
              <p className="text-white font-black text-lg leading-tight">Smart Classrooms</p>
              <p className="text-white/60 text-[10px] uppercase tracking-wider font-bold">Interactive Learning</p>
            </div>
          </div>
        </div>

        {/* Panel 3 */}
        <div className="aspect-[4/3] md:aspect-auto rounded-[1.2rem] overflow-hidden bg-[#E4F1D6] relative group">
          <Image 
            src="/images/hero.png" 
            alt="Campus" 
            fill 
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover mix-blend-multiply opacity-85 group-hover:scale-105 transition-transform duration-700" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
            <div>
              <p className="text-white font-black text-lg leading-tight">Our Campus</p>
              <p className="text-white/60 text-[10px] uppercase tracking-wider font-bold">Soniya Vihar, Delhi</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── Bottom Info Row ── */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="flex flex-col lg:flex-row items-center justify-between gap-10 pt-10 border-t border-foreground/8"
      >
        {/* Description */}
        <p className="text-sm text-foreground/50 font-bold leading-relaxed max-w-sm text-center lg:text-left italic">
          A K–12 NCERT school blending academic rigour, moral development, and modern facilities in Soniya Vihar, Delhi.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 shrink-0">
          <Link href="/admissions">
            <Button className="bg-foreground text-background hover:bg-primary hover:text-white rounded-full px-8 h-12 text-xs font-black tracking-widest uppercase transition-all hover:scale-105 shadow-xl">
              Apply Now
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Link href="/curriculum">
            <Button variant="outline" className="rounded-full px-8 h-12 text-xs font-black tracking-widest uppercase border-foreground/10 hover:bg-foreground hover:text-background transition-all">
              Curriculum
            </Button>
          </Link>
        </div>

        {/* Stats strip */}
        <div className="flex items-center gap-8 lg:gap-12 shrink-0">
          {[
            { val: "1K+", lbl: "Students" },
            { val: "50+", lbl: "Teachers" },
            { val: "98%", lbl: "Parent Trust" },
          ].map((s, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <span className="font-heading font-black text-3xl lg:text-4xl leading-none tracking-tighter">{s.val}</span>
              <span className="text-[8px] lg:text-[10px] uppercase tracking-[0.2em] text-foreground/30 font-black mt-2">{s.lbl}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
