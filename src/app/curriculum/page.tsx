"use client";

import { motion } from "framer-motion";
import { BookOpen, Award, Target, FlaskConical, Users, Music } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CurriculumPage() {
  return (
    <div className="pt-24 pb-20 overflow-hidden bg-background">
      {/* Cinematic Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden border-b border-foreground/5">
        <div className="container mx-auto px-4 max-w-[1400px] relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center space-y-8"
          >
            <div className="flex items-center gap-3 px-6 py-2 bg-primary/10 rounded-full">
              <BookOpen className="w-4 h-4 text-primary" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary italic">Academy Framework</span>
            </div>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-foreground leading-[0.8] uppercase italic">
              Academic <br />
              <span className="text-foreground/20 italic font-light lowercase">Architecture</span>
            </h1>
            <p className="text-foreground/60 font-medium italic max-w-2xl mx-auto text-lg leading-relaxed">
              We follow a robust NCERT-aligned curriculum enhanced with global pedagogical standards to nurture intellectual curiosity.
            </p>
          </motion.div>
        </div>
        
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-[120px] -z-10" />
      </section>

      {/* The Wings - Color Coded Blocks */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 max-w-[1400px] space-y-24">
          <WingSection 
            title="Discovery Phase"
            wing="Primary (Nursery - V)"
            desc="Focusing on foundational literacy and cognitive development through sensory play and storytelling."
            color="bg-[#F8FBEE]" // Light Pastel Green
            textColor="text-[#3F4E28]"
            borderColor="border-[#DCE7C5]"
            icon={<Users className="w-8 h-8" />}
            subjects={["Foundational English", "Junior Mathematics", "Nature & EVS", "Fine Arts", "Creative Expression"]}
          />

          <WingSection 
            title="Foundation Phase"
            wing="Middle (VI - VIII)"
            desc="Strengthening core competencies in Science, Humanities, and Technology with a focus on conceptual clarity."
            color="bg-primary/5" // Light Lavender/Primary tint
            textColor="text-primary"
            borderColor="border-primary/20"
            icon={<FlaskConical className="w-8 h-8" />}
            subjects={["Integrative Science", "Global History", "Computation & AI", "Algebraic Thinking", "Structural English"]}
            reverse
          />

          <WingSection 
            title="Excellence Phase"
            wing="Senior (IX - XII Prep)"
            desc="Advanced academic rigour designed to prepare students for national boards and competitive future landscapes."
            color="bg-foreground/[0.02]"
            textColor="text-foreground"
            borderColor="border-foreground/10"
            icon={<Award className="w-8 h-8" />}
            subjects={["Subject Specialization", "Critical Analysis", "Leadership Labs", "Academic Research", "Public Speaking"]}
          />
        </div>
      </section>

      {/* Beyond Academics Grid */}
      <section className="py-24 bg-foreground text-background rounded-[4rem] mx-4 lg:mx-8">
        <div className="container mx-auto px-4 max-w-[1400px]">
          <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-20 px-8">
            <div className="space-y-4">
               <span className="text-primary text-[10px] font-black uppercase tracking-widest">Holistic Growth</span>
               <h2 className="text-4xl md:text-6xl font-black tracking-tighter italic uppercase leading-[0.85]">
                 Beyond <br />
                 <span className="text-primary italic font-light lowercase">Classrooms</span>
               </h2>
            </div>
            <p className="max-w-md text-background/50 text-sm font-medium italic leading-relaxed">
              True education transcends textbooks. We prioritize sports, music, and social responsibility equally.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
             <ActivityCard icon={<Target className="w-6 h-6" />} title="Elite Sports" desc="Professional training in Football, Cricket & Yoga." />
             <ActivityCard icon={<Music className="w-6 h-6" />} title="Vocal & Arts" desc="Classical music sessions and contemporary media arts." />
             <ActivityCard icon={<Award className="w-6 h-6" />} title="Leadership" desc="Student council and community outreach programs." />
             <ActivityCard icon={<BookOpen className="w-6 h-6" />} title="Moral Science" desc="Daily character building and ethics workshops." />
          </div>
        </div>
      </section>

      {/* Methodology CTA */}
      <section className="py-32 text-center">
        <div className="container mx-auto px-4 max-w-3xl space-y-12">
          <h3 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter text-foreground leading-none">
            Join the <span className="text-primary lowercase font-light">future</span> of learning
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
             <Link href="/admissions">
                <Button className="h-16 px-12 bg-primary text-white rounded-full font-black uppercase tracking-[0.2em] text-[10px] hover:scale-105 transition-all shadow-2xl shadow-primary/30">
                  Register for 2025-26
                </Button>
             </Link>
             <Link href="/contact">
                <Button variant="outline" className="h-16 px-12 border-foreground/10 rounded-full font-black uppercase tracking-[0.2em] text-[10px] hover:bg-foreground/5 transition-all">
                  Request Prospectus
                </Button>
             </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function WingSection({ title, wing, desc, color, textColor, borderColor, icon, subjects, reverse = false }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-16 items-center`}
    >
      {/* Content */}
      <div className="w-full lg:w-1/2 space-y-8">
        <div className="space-y-2">
           <span className={`${textColor} text-[10px] font-black uppercase tracking-[0.3em] italic`}>{wing}</span>
           <h3 className="text-4xl md:text-6xl font-black tracking-tighter italic uppercase text-foreground leading-none">{title}</h3>
        </div>
        <p className="text-foreground/50 text-lg font-medium italic leading-relaxed max-w-xl">
          {desc}
        </p>
        <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
           {subjects.map((s: string) => (
             <div key={s} className="flex items-center gap-3 p-4 rounded-2xl bg-foreground/[0.02] border border-foreground/5 group hover:border-primary/30 transition-colors">
                <div className={`w-1.5 h-1.5 rounded-full ${textColor} group-hover:scale-150 transition-transform`} />
                <span className="text-[10px] font-black uppercase tracking-widest text-foreground/40 italic">{s}</span>
             </div>
           ))}
        </div>
      </div>

      {/* Visual Block */}
      <div className={`w-full lg:w-1/2 aspect-video rounded-[3.5rem] ${color} border-2 ${borderColor} flex items-center justify-center p-12 relative overflow-hidden group`}>
         <div className={`absolute inset-0 bg-white/20 blur-3xl rounded-full scale-150 group-hover:scale-100 transition-transform duration-1000`} />
         <div className={`${textColor} relative z-10 space-y-4 text-center`}>
            {icon}
            <p className="text-xs font-black uppercase tracking-[0.5em] opacity-40">Core Expertise</p>
         </div>
      </div>
    </motion.div>
  );
}

function ActivityCard({ icon, title, desc }: any) {
  return (
    <div className="p-10 rounded-[2.5rem] bg-background/5 border border-background/10 hover:bg-background/10 transition-all group flex flex-col h-full">
       <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary mb-8 group-hover:scale-110 transition-transform">
          {icon}
       </div>
       <h4 className="text-xl font-black italic uppercase text-white mb-3">{title}</h4>
       <p className="text-xs font-bold text-white/40 italic leading-relaxed">{desc}</p>
    </div>
  );
}

function WingCard({ title, subtitle, desc, icon, subjects, highlight = false }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`p-10 rounded-[3rem] border transition-all hover:shadow-2xl group ${highlight ? 'bg-primary border-primary text-primary-foreground' : 'bg-foreground/[0.02] border-foreground/5 text-foreground'}`}
    >
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 ${highlight ? 'bg-white/20' : 'bg-primary/10 text-primary'}`}>
        {icon}
      </div>
      <div className="space-y-4">
        <div>
          <h3 className="text-2xl font-black italic uppercase leading-none">{title}</h3>
          <p className={`text-[10px] font-black uppercase tracking-widest mt-2 ${highlight ? 'text-white/60' : 'text-primary'}`}>{subtitle}</p>
        </div>
        <p className={`text-sm font-bold italic leading-relaxed ${highlight ? 'text-white/80' : 'text-foreground/50'}`}>
          {desc}
        </p>
        <div className="pt-6 space-y-2">
           <p className={`text-[9px] font-black uppercase tracking-[0.2em] mb-3 ${highlight ? 'text-white/40' : 'text-foreground/30'}`}>Key Subjects</p>
           <ul className="grid grid-cols-1 gap-2">
              {subjects.map((s: string) => (
                <li key={s} className="flex items-center gap-2 text-[10px] font-black italic uppercase tracking-tight">
                  <div className={`w-1 h-1 rounded-full ${highlight ? 'bg-white' : 'bg-primary'}`} />
                  {s}
                </li>
              ))}
           </ul>
        </div>
      </div>
    </motion.div>
  );
}

function MethodStep({ num, title, desc }: any) {
  return (
    <div className="flex gap-6 group">
      <span className="text-3xl font-black text-primary/20 italic group-hover:text-primary transition-colors">{num}</span>
      <div className="space-y-1">
        <h4 className="text-lg font-black italic uppercase tracking-tight">{title}</h4>
        <p className="text-sm font-bold text-foreground/40 italic leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
