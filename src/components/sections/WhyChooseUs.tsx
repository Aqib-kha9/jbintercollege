"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { GraduationCap, BookOpen, Users, ShieldCheck, Sparkle } from "lucide-react";

export default function WhyChooseUs() {
  const bottomFeatures = [
    {
      icon: <BookOpen className="w-4 h-4 text-foreground/60" />,
      title: "Structured NCERT",
      desc: "Step-by-step milestones from Nursery to Class 8."
    },
    {
      icon: <ShieldCheck className="w-4 h-4 text-foreground/60" />,
      title: "Nurturing Environment",
      desc: "A safe, caring culture where every child feels valued."
    },
    {
      icon: <GraduationCap className="w-4 h-4 text-foreground/60" />,
      title: "Proven Results",
      desc: "Top board scores and state-level winners."
    },
    {
      icon: <Users className="w-4 h-4 text-foreground/60" />,
      title: "Elite Facilities",
      desc: "Advanced smart classrooms and digital hubs."
    }
  ];

  return (
    <section className="relative w-full py-16 lg:py-24 px-2 lg:px-3 bg-background overflow-hidden uppercase font-heading">
      
      {/* Top Section: Story + Image */}
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center mb-16 lg:mb-24">
        
        {/* Left: Content */}
        <div className="flex flex-col items-start space-y-8">
           <div className="flex items-center gap-2">
              <Sparkle className="w-4 h-4 text-foreground/40 fill-foreground/10" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/40">WHY CHOOSE US</span>
           </div>
           
           <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-4xl lg:text-7xl font-black tracking-tighter text-foreground leading-[0.9]"
           >
             Structured Path <br />
             <span className="text-primary italic font-light lowercase">for every </span>Journey
           </motion.h2>

           <motion.p 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="text-sm lg:text-base text-foreground/40 max-w-lg leading-relaxed font-bold normal-case"
           >
             Academic excellence meets holistic development. We guide our students through 
             every milestone with care, precision, and a vision for future leadership.
           </motion.p>

           <motion.button 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="bg-primary text-primary-foreground text-[10px] font-black tracking-widest px-10 py-4 rounded-full hover:scale-105 transition-transform shadow-xl shadow-primary/20"
           >
             EXPLORE J.B INTER COLLAGE
           </motion.button>
        </div>

        {/* Right: Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full aspect-[4/3] rounded-[2rem] lg:rounded-[3rem] overflow-hidden shadow-2xl"
        >
           <Image 
             src="/images/iqra_teacher_student_interaction.png" 
             alt="J.B Inter Collage Support"
             fill
             className="object-cover"
             priority
           />
        </motion.div>
      </div>

      {/* Decorative Divider */}
      <div className="max-w-[1400px] mx-auto mb-12">
         <div className="w-full h-px bg-foreground/5 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1/4 h-full bg-primary" />
         </div>
      </div>

      {/* Bottom Section: Feature Strip */}
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        {bottomFeatures.map((f, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col space-y-4"
          >
            <div className="flex items-center gap-3">
               <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                  {f.icon}
               </div>
               <h3 className="text-sm font-black tracking-tight text-foreground">{f.title}</h3>
            </div>
            <p className="text-[11px] text-foreground/40 leading-relaxed font-bold normal-case">
              {f.desc}
            </p>
          </motion.div>
        ))}
      </div>

    </section>
  );
}
