"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Calendar, Bell, Info, Megaphone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const events = [
   {
      id: 1,
      month: "APR",
      day: "15",
      year: "2025",
      title: "Annual Sports Achievement Day",
      desc: "A day of athletic brilliance and inter-house competition at the main stadium.",
      tag: "Championship",
      img: "/images/students.png"
   },
   {
      id: 2,
      month: "MAY",
      day: "02",
      year: "2025",
      title: "Global Science Fair",
      desc: "Innovation meets curiosity. Showcase your research to the industry experts.",
      tag: "Exhibition",
      img: "/images/hero.png"
   },
   {
      id: 3,
      month: "JUN",
      day: "12",
      year: "2025",
      title: "Parent-Teacher Meet",
      desc: "Reviewing the progress of our future leaders with specialized feedback cycles.",
      tag: "Academic",
      img: "/images/classroom.png"
   },
];

const notices = [
   {
      id: 1,
      title: "Eid-ul-Fitr Holiday Announcement",
      date: "28 Mar",
      info: "School will remain closed from March 28th to April 2nd.",
      type: "Holiday",
      urgent: true,
      color: "bg-secondary"
   },
   {
      id: 2,
      title: "Primary Board Exam Final Schedule",
      date: "05 Apr",
      info: "The final datesheets for Class 8 & 10 have been uploaded.",
      type: "Academic",
      urgent: false,
      color: "bg-primary"
   },
   {
      id: 3,
      title: "Last Date for Quarterly Fee Submission",
      date: "10 Apr",
      info: "Please clear all outstanding dues to avoid late penalties.",
      type: "Finance",
      urgent: false,
      color: "bg-foreground/20"
   }
];

export default function Events() {
   return (
      <div id="events" className="w-full font-heading lowercase">

         {/* ── SECTION 1: CINEMATIC EVENTS GALLERY ── */}
         <section className="relative w-full py-24 lg:py-32 bg-background overflow-hidden border-t border-foreground/5">
            <div className="container mx-auto px-2 lg:px-3 max-w-[1400px]">

               {/* Header */}
               <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 px-2">
                  <div className="flex flex-col items-start space-y-4">
                     <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-primary" />
                        <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/40 uppercase">Upcoming Hub</span>
                     </div>
                     <h2 className="text-4xl lg:text-7xl font-black tracking-tighter text-foreground leading-[0.85] normal-case">
                        Academy <br />
                        <span className="text-secondary italic font-light lowercase">Cinematic </span>Events
                     </h2>
                  </div>
                  <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
                     <Button variant="outline" className="rounded-full px-10 h-14 text-xs font-black border-foreground/10 hover:bg-foreground hover:text-background transition-all uppercase tracking-widest">
                        View Full Calendar <ArrowRight className="ml-3 h-4 w-4" />
                     </Button>
                  </motion.div>
               </div>

               {/* Events Grid (Full Width Narrative) */}
               <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 px-2">

                  {/* Main Hero Spotlight (Column 1-7) */}
                  <motion.div
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true, amount: 0.1 }}
                     className="lg:col-span-7 group relative"
                     style={{ willChange: "transform" }}
                  >
                     <div className="relative aspect-[4/3] rounded-[2.5rem] lg:rounded-[4rem] overflow-hidden shadow-2xl bg-foreground/5 border border-foreground/5">
                        <Image
                           src={events[0].img}
                           alt={events[0].title}
                           fill
                           priority
                           sizes="(max-width: 1024px) 100vw, 60vw"
                           className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

                        {/* High-End Date Badge */}
                        <div className="absolute top-8 right-8 flex flex-col items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20">
                           <span className="text-[10px] font-black text-white/50 tracking-[0.2em] leading-none mb-1 uppercase">{events[0].month}</span>
                           <span className="text-2xl font-black text-white leading-none">{events[0].day}</span>
                        </div>

                        {/* Cinematic Content Layer */}
                        <div className="absolute bottom-10 left-10 right-10">
                           <div className="flex items-center gap-3 mb-4">
                              <span className="px-4 py-1.5 bg-primary text-primary-foreground text-[8px] font-black tracking-widest uppercase rounded-full">
                                 {events[0].tag}
                              </span>
                              <span className="text-[9px] font-black text-white/60 tracking-widest uppercase italic">{events[0].year}</span>
                           </div>
                           <h3 className="text-3xl md:text-5xl font-black text-white tracking-tighter leading-[0.85] normal-case mb-4">
                              {events[0].title.split(" ").slice(0, 2).join(" ")} <br />
                              <span className="text-primary italic font-light lowercase">{events[0].title.split(" ").slice(2).join(" ")}</span>
                           </h3>
                           <p className="max-w-md text-white/60 text-xs md:text-sm font-bold leading-relaxed normal-case italic">
                              {events[0].desc}
                           </p>
                        </div>
                     </div>
                  </motion.div>

                  {/* Secondary Events Grid (Column 8-12) */}
                  <div className="lg:col-span-5 flex flex-col gap-8">
                     <div className="flex flex-col gap-10">
                        {events.slice(1).map((e, i) => (
                           <motion.div
                              key={e.id}
                              initial={{ opacity: 0, x: 20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true, amount: 0.1 }}
                              transition={{ delay: i * 0.1, duration: 0.5 }}
                              className="group flex gap-6 lg:gap-8 items-start"
                              style={{ willChange: "transform" }}
                           >
                              <div className="relative w-32 md:w-40 lg:w-44 h-32 md:h-40 lg:h-44 rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden shrink-0 border border-foreground/5 bg-foreground/5">
                                 <Image
                                    src={e.img}
                                    alt={e.title}
                                    fill
                                    sizes="(max-width: 768px) 128px, 176px"
                                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                                 />
                                 <div className="absolute top-4 left-4 px-2 py-1 bg-white/90 backdrop-blur-md rounded-lg text-foreground text-[7px] font-black tracking-widest uppercase">
                                    {e.day} {e.month}
                                 </div>
                              </div>
                              <div className="flex flex-col pt-2">
                                 <div className="flex items-center gap-2 mb-2">
                                    <span className="text-[9px] font-black text-primary tracking-widest uppercase">{e.tag}</span>
                                 </div>
                                 <h4 className="text-xl md:text-2xl font-black text-foreground tracking-tighter leading-tight mb-2 group-hover:text-primary transition-colors normal-case italic">
                                    {e.title}
                                 </h4>
                                 <p className="text-[10px] text-foreground/40 font-bold leading-relaxed normal-case italic line-clamp-2">
                                    {e.desc}
                                 </p>
                                 <div className="mt-4 flex items-center gap-2 text-foreground/20 italic group-hover:text-primary transition-colors">
                                    <span className="text-[8px] font-black tracking-widest uppercase">Remind Me</span>
                                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                                 </div>
                              </div>
                           </motion.div>
                        ))}
                     </div>

                     {/* Secondary Feature Button */}
                     <div className="mt-auto pt-8 border-t border-foreground/5">
                        <div className="p-6 rounded-[2.5rem] bg-foreground/[0.02] border border-foreground/5 relative overflow-hidden group cursor-pointer">
                           <div className="flex items-center justify-between relative z-10">
                              <div>
                                 <span className="text-[9px] font-black text-foreground/40 tracking-widest uppercase block mb-1">Archive</span>
                                 <h5 className="text-lg font-black text-foreground tracking-tighter uppercase italic">Legacy Explorer</h5>
                              </div>
                              <div className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                                 <ArrowRight className="w-4 h-4" />
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>

               </div>
            </div>
         </section>

         {/* ── SECTION 2: DIGITAL BULLETIN HUB ── */}
         <section className="relative w-full py-24 lg:py-32 bg-background overflow-hidden border-t border-foreground/5">
            <div className="container mx-auto px-2 lg:px-3 max-w-[1400px]">

               {/* Header */}
               <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 px-2 lg:px-3">
                  <div className="flex flex-col items-start space-y-4">
                     <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/40 uppercase">Bulletin Hub</span>
                     </div>
                     <h2 className="text-4xl lg:text-7xl font-black tracking-tighter text-foreground leading-[0.85] normal-case">
                        Digital <br />
                        <span className="text-secondary italic font-light lowercase">Broadcast </span>Hub
                     </h2>
                  </div>

                  <div className="flex flex-col items-start md:items-end gap-6">
                     {/* Archive Status Pill (Subtle) */}
                     <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="hidden sm:flex items-center gap-3 px-5 py-2.5 bg-foreground/[0.02] rounded-full border border-foreground/5"
                     >
                        <Calendar className="w-3.5 h-3.5 text-foreground/20" />
                        <span className="text-[9px] font-black tracking-[0.2em] text-foreground/40 uppercase">Archive Portal Open</span>
                     </motion.div>

                     {/* Main CTA Button */}
                     <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                     >
                        <Button className="bg-foreground text-background hover:bg-primary hover:text-primary-foreground rounded-full px-10 h-14 text-[10px] font-black uppercase tracking-widest transition-all shadow-xl group">
                           View All Circulars <ArrowRight className="ml-4 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                     </motion.div>
                  </div>
               </div>

               {/* Elite Digest Grid */}
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-4 px-2 lg:px-3">
                  {notices.map((n, i) => (
                     <motion.div
                        key={n.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ delay: i * 0.1, duration: 0.5 }}
                        className="group relative bg-white p-10 lg:p-12 rounded-[3.5rem] border border-foreground/5  transition-all duration-500 overflow-hidden"
                        style={{ willChange: "transform" }}
                     >
                        {/* Abstract Shape Overlay (Subtle) */}
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-foreground/[0.02] rounded-full group-hover:scale-150 transition-transform duration-1000" />

                        <div className="relative z-10 flex flex-col h-full">
                           {/* Date Stamp */}
                           <div className="flex items-center justify-between mb-10">
                              <div className="flex flex-col">
                                 <span className="text-5xl font-black text-foreground tracking-tighter leading-none mb-1">{n.date.split(" ")[0]}</span>
                                 <span className="text-[10px] font-black text-foreground/20 italic tracking-widest uppercase">{n.date.split(" ")[1]} 2025</span>
                              </div>
                              <div className={`p-4 rounded-2xl ${n.color} bg-opacity-10 flex items-center justify-center`}>
                                 <Info className={`w-5 h-5 ${n.color.replace('bg-', 'text-')}`} />
                              </div>
                           </div>

                           <div className="space-y-4">
                              <div className="flex items-center gap-2">
                                 <span className={`w-1.5 h-1.5 rounded-full ${n.urgent ? 'bg-secondary animate-ping' : 'bg-primary'}`} />
                                 <span className="text-[9px] font-black text-foreground/40 tracking-widest uppercase">{n.type} Advisory</span>
                              </div>
                              <h4 className="text-2xl md:text-3xl font-black text-foreground tracking-tighter leading-tight normal-case group-hover:text-primary transition-colors italic">
                                 {n.title}
                              </h4>
                              <p className="text-[11px] text-foreground/40 font-bold leading-relaxed normal-case italic">
                                 {n.info}
                              </p>
                           </div>

                           <div className="mt-12 pt-8 border-t border-foreground/5 flex items-center justify-between">
                              <Button variant="link" className="p-0 h-auto text-[10px] font-black tracking-widest text-primary uppercase flex items-center gap-2 group/btn">
                                 Full Notice <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                              </Button>
                              <div className="hidden sm:block text-[8px] font-black text-foreground/20 tracking-widest uppercase italic">
                                 J.B Inter Collage Bulletin
                              </div>
                           </div>
                        </div>
                     </motion.div>
                  ))}
               </div>


            </div>
         </section>

      </div>
   );
}
