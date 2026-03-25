"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const teachers = [
  {
    name: "MRS. SARAH KHAN",
    role: "Mathematics Lead",
    image: "/images/iqra_teacher_math_portrait.jpg"
  },
  {
    name: "MR. DAVID AHMED",
    role: "Science & Innovation",
    image: "/images/iqra_teacher_math_portrait1.jpg" // Placeholder due to quota
  },
  {
    name: "MS. EMILY SINGH",
    role: "English Literature",
    image: "/images/iqra_teacher_math_portrait2.jpg" // Placeholder due to quota
  },
  {
    name: "MR. RASHID ALI",
    role: "Physical Education",
    image: "/images/iqra_teacher_math_portrait.jpg" // Placeholder due to quota
  }
];

export default function MeetTeachers() {
  return (
    <section className="relative w-full py-16 lg:py-24 px-2 lg:px-3 bg-background border-t border-foreground/5 overflow-hidden uppercase font-heading">
      <div className="max-w-[1400px] mx-auto">
        
        {/* ── Branded Grid Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 lg:mb-20">
          <div className="flex flex-col items-start space-y-6 lg:space-y-8">
             <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-foreground/40 fill-foreground/10" />
                <span className="text-[9px] sm:text-xs font-black tracking-[0.4em] text-foreground/40">OUR FACULTY</span>
             </div>
             
             <motion.h2 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="text-3xl lg:text-7xl font-black tracking-tighter text-foreground leading-[0.9]"
             >
               Meet Your <br />
               <span className="text-secondary italic font-light lowercase">dedicated </span>Educators
             </motion.h2>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="relative lg:pb-4 border-l-4 border-secondary pl-6"
          >
             <p className="max-w-[450px] text-xs lg:text-base text-foreground/50 leading-relaxed font-bold normal-case italic">
               "At Iqra Public School, every child is nurtured by experts who combine traditional values with modern academic rigor."
             </p>
          </motion.div>
        </div>

        {/* ── Minimalist Portrait Grid ── */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-3">
           {teachers.map((teacher, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex flex-col group cursor-pointer"
              style={{ willChange: "transform" }}
            >
              <div className="relative aspect-[4/5] rounded-[1rem] lg:rounded-[1.5rem] overflow-hidden mb-4 bg-accent border border-foreground/5 group-hover:shadow-2xl transition-shadow duration-500">
                <Image 
                  src={teacher.image} 
                  alt={teacher.name} 
                  fill 
                  priority={i === 0}
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm md:text-lg lg:text-2xl font-black tracking-tighter text-foreground leading-none">
                  {teacher.name}
                </h3>
                <p className="text-[7px] sm:text-[9px] lg:text-xs font-black tracking-[0.2em] text-foreground/40 uppercase mt-1">
                  {teacher.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
