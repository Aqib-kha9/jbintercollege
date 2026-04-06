"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

export default function VirtualTour() {
  return (
    <section className="py-16 lg:py-24 bg-background border-t border-foreground/5 overflow-hidden">
      <div className="container mx-auto px-2 sm:px-2 lg:px-3 max-w-[1400px]">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-foreground/40 font-bold mb-3">Experience J.B INTER COLLAGE</p>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-[0.9] tracking-tight">
              VIRTUAL SCHOOL <br /> TOUR 2025
            </h2>
          </div>
          <p className="text-sm text-foreground/50 font-medium max-w-xs leading-relaxed">
            Take a peek inside our campus and see how our students learn and play every day.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[1.5rem] overflow-hidden aspect-[21/9] group cursor-pointer"
          style={{ willChange: "transform" }}
        >
          <video
            src="/images/215475.mp4"
            poster="/images/hero.png"
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
          
         

          {/* Bottom info */}
          <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-10">
            <span className="bg-[#E4F1D6] text-foreground text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4 inline-block">
              Watch Full Video (4:20)
            </span>
            <p className="text-white font-heading font-black text-2xl md:text-3xl leading-tight">
              Discover the Journey of <br /> Excellence at J.B INTER COLLAGE
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
