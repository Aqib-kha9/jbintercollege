"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AdmissionsCTA() {
  return (
    <section className="py-16 lg:py-24 bg-background border-t border-foreground/5">
      <div className="container mx-auto px-2 sm:px-2 lg:px-3 max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-[2.5rem] overflow-hidden min-h-[420px] flex items-center"
        >
          {/* Full-bleed background photo */}
          <Image src="/images/hero.png" alt="School campus" fill className="object-cover" />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-foreground/85" />
          {/* Decorative glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#E4F1D6]/10 rounded-full blur-[100px] pointer-events-none" />
          {/* Content */}
          <div className="relative z-10 w-full px-10 md:px-16 py-14 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="max-w-xl">
              <div className="mb-8 space-y-4">
                <p className="text-[10px] text-white/30 font-bold italic tracking-widest uppercase">
                  &ldquo;The foundation of every state is the education of its youth.&rdquo;
                </p>
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-white/50 font-black italic">Now Enrolling</span>
                </div>
              </div>
              <h2 className="font-heading text-4xl md:text-5xl lg:text-[3.5rem] font-black leading-[0.9] tracking-tight mb-4 text-white">
                SECURE YOUR <br />
                <span className="relative inline-block">
                  <span className="absolute inset-x-0 bottom-1 h-3 bg-[#E4F1D6]/30 -z-10 rounded-sm"></span>
                  CHILD&apos;S FUTURE
                </span>
              </h2>
              <p className="text-white/55 text-sm font-medium leading-relaxed max-w-md">
                Admissions for Session 2025–26 are now open. Limited seats for Nursery through Class 8.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <Link href="/admissions">
                <Button size="lg" className="bg-[#E4F1D6] text-foreground hover:bg-[#D5E6BD] rounded-full px-8 font-black text-sm h-12 shadow-sm transition-all hover:scale-105">
                  Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-white/30 text-black hover:bg-white/10 rounded-full px-8 font-black text-sm h-12 transition-all">
                  Download Prospectus
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
