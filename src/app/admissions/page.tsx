"use client";

import { motion } from "framer-motion";
import { User, Phone, GraduationCap, BookOpen, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdmissionsPage() {
  return (
    <div className="pt-24 pb-20 overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 bg-background border-b border-foreground/5 overflow-hidden">
        <div className="container mx-auto px-4 max-w-[1400px] text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-black">Join Our Community</span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-foreground italic leading-none uppercase">
              Admission <span className="text-primary italic font-light lowercase">Portal</span>
            </h1>
            <p className="text-foreground/50 font-bold italic max-w-2xl mx-auto leading-relaxed">
              We are excited to welcome new students for the 2025-26 academic session. Start your child&apos;s journey toward excellence today.
            </p>
          </motion.div>
        </div>
        
        {/* Decorative background element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,var(--primary)_0%,transparent_70%)] opacity-[0.03] pointer-events-none" />
      </section>

      {/* Main Content */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-[1400px]">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            
            {/* Left: Form Application */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full lg:w-2/3 bg-foreground/[0.02] border border-foreground/5 rounded-[3.5rem] p-8 md:p-12 lg:p-16 relative"
            >
              <div className="mb-12">
                <h2 className="text-3xl font-black tracking-tighter italic uppercase mb-2">Registration Form</h2>
                <p className="text-foreground/40 text-[10px] font-bold tracking-widest uppercase">Please fill in the details accurately</p>
              </div>

              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <Input placeholder="Student's Full Name" icon={<GraduationCap className="w-4 h-4" />} />
                  <Input placeholder="Parent / Guardian Name" icon={<User className="w-4 h-4" />} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <Input placeholder="Primary Contact Number" icon={<Phone className="w-4 h-4" />} />
                  <div className="relative group">
                    <BookOpen className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/20 group-focus-within:text-primary transition-colors" />
                    <select className="w-full bg-background border border-foreground/10 rounded-full h-16 pl-14 pr-6 text-sm font-bold appearance-none italic focus:outline-none focus:border-primary transition-all cursor-pointer">
                      <option value="" disabled selected>Grade Applying For</option>
                      {['Nursery', 'LKG', 'UKG', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8'].map(grade => (
                        <option key={grade} value={grade}>{grade}</option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <div className="relative group">
                  <textarea 
                    placeholder="Any specific educational needs or comments?" 
                    rows={4}
                    className="w-full bg-background border border-foreground/10 rounded-[2rem] p-6 text-sm font-bold focus:outline-none focus:border-primary transition-colors resize-none italic"
                  />
                </div>

                <Button className="w-full h-16 bg-primary text-primary-foreground rounded-full text-xs font-black tracking-widest uppercase shadow-2xl shadow-primary/20 hover:scale-[1.01] transition-all">
                  Submit Application <Send className="ml-2 w-4 h-4" />
                </Button>
              </form>
            </motion.div>

            {/* Right: Steps & Info */}
            <div className="w-full lg:w-1/3 space-y-12">
              <div className="bg-foreground/[0.02] border border-foreground/5 rounded-[2.5rem] p-10 space-y-8">
                <h3 className="text-xl font-black italic uppercase tracking-tight">Admission Process</h3>
                <div className="space-y-6">
                  <Step num="01" title="Online Application" desc="Submit the form with student and parent details." />
                  <Step num="02" title="Counseling Session" desc="Our team will call you for an interaction subsession." />
                  <Step num="03" title="Campus Visit" desc="Visit the school for document verification." />
                  <Step num="04" title="Final Enrollment" desc="Secure the seat by completing fee formalities." />
                </div>
              </div>

              <div className="p-10 bg-primary/10 rounded-[2.5rem] space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black italic uppercase tracking-tight">Why Choose J.B Inter Collage?</h3>
                <ul className="space-y-3">
                  {['Personalized Attention', 'Modern Curriculum', 'Sports & Arts Clubs', 'Safe Campus Environment'].map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm font-bold italic text-foreground/60">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

function Input({ placeholder, icon }: { placeholder: string, icon: React.ReactNode }) {
  return (
    <div className="relative group">
      <div className="absolute left-6 top-1/2 -translate-y-1/2 text-foreground/20 group-focus-within:text-primary transition-colors">
        {icon}
      </div>
      <input 
        type="text" 
        placeholder={placeholder}
        className="w-full bg-background border border-foreground/10 rounded-full h-16 pl-14 pr-6 text-sm font-bold focus:outline-none focus:border-primary transition-all placeholder:text-foreground/20 italic"
      />
    </div>
  );
}

function Step({ num, title, desc }: { num: string, title: string, desc: string }) {
  return (
    <div className="flex gap-4">
      <span className="text-xl font-black text-primary/20 italic">{num}</span>
      <div className="space-y-1 text-left">
        <h4 className="text-sm font-black italic uppercase tracking-tight">{title}</h4>
        <p className="text-xs font-bold text-foreground/40 leading-relaxed italic">{desc}</p>
      </div>
    </div>
  );
}
