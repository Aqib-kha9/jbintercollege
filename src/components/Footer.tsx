"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GraduationCap, MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background text-foreground pt-32 pb-12 border-t border-foreground/5 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1400px]">
        {/* Editorial Top Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-16 mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl space-y-10"
          >
            <Link href="/" className="flex items-center gap-4 group">
               <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white shadow-xl shadow-primary/20 rotate-3 transition-transform group-hover:rotate-0">
                  <GraduationCap className="h-6 w-6 stroke-[2]" />
               </div>
               <span className="font-heading text-2xl md:text-3xl font-black tracking-tighter text-foreground italic uppercase">
                 Iqra <span className="text-foreground/20 italic font-light lowercase">Public School</span>
               </span>
            </Link>
            <p className="text-foreground/80 text-lg md:text-xl font-medium italic leading-[1.4]">
              Empowering the next generation with academic rigour, moral integrity, and a global perspective since 1997.
            </p>
            <div className="flex gap-4">
               <SocialLink type="instagram" href="#" />
               <SocialLink type="facebook" href="#" />
               <SocialLink type="linkedin" href="#" />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-end text-right space-y-4"
          >
             <p className="text-[10px] font-black uppercase tracking-[0.5em] text-primary italic">The Quote</p>
             <blockquote className="text-xl md:text-2xl font-black italic text-foreground/40 leading-none max-w-xs uppercase tracking-tighter">
               &ldquo;Knowledge is the light that illuminates the path to success&rdquo;
             </blockquote>
          </motion.div>
        </div>

        {/* Link Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
          <FooterColumn title="Explorations">
             <FooterLink label="Our Story" href="/about" />
             <FooterLink label="Meet Faculty" href="/#faculty" />
             <FooterLink label="School Events" href="/#events" />
             <FooterLink label="Gallery" href="/#gallery" />
             <FooterLink label="Campus FAQ" href="/#faq" />
          </FooterColumn>

          <FooterColumn title="Academic Wings">
             <FooterLink label="Discovery Phase" href="/curriculum" />
             <FooterLink label="Foundation" href="/curriculum" />
             <FooterLink label="Senior Prep" href="/curriculum" />
             <FooterLink label="Admissions" href="/admissions" />
          </FooterColumn>

          <FooterColumn title="Resources">
             <FooterLink label="Student Portal" href="#" />
             <FooterLink label="Online Library" href="#" />
             <FooterLink label="Notice Board" href="/#events" />
             <FooterLink label="Career Desk" href="#" />
          </FooterColumn>

          <div className="col-span-2 space-y-8">
             <h4 className="text-[10px] uppercase font-black tracking-[0.3em] text-foreground/20 italic">Contact Center</h4>
             <div className="space-y-6">
                <ContactInfo icon={<MapPin className="w-4 h-4" />} label="Soniya Vihar 3rd Pusta, New Delhi 110094" />
                <ContactInfo icon={<Phone className="w-4 h-4" />} label="01343-250320" />
                <ContactInfo icon={<Mail className="w-4 h-4" />} label="info@iqrapublicschool.com" />
             </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-foreground/5 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden">
          <div className="flex flex-col md:flex-row items-center gap-3">
             <p className="text-[10px] font-black uppercase tracking-widest text-foreground/40">
               © {currentYear} Iqra Public School.
             </p>
             <div className="hidden md:block w-1 h-1 rounded-full bg-foreground/20" />
             <p className="text-[10px] font-black uppercase tracking-widest text-foreground/40 flex items-center gap-2">
               Crafted by <Link href="https://www.linkedin.com/in/aqib-kha9" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-foreground transition-all underline underline-offset-8 decoration-primary/20 hover:decoration-primary">Aqib</Link>
             </p>
          </div>
          <div className="flex items-center gap-8">
            <FooterLink label="Privacy" href="#" />
            <FooterLink label="Terms" href="#" />
          </div>
        </div>
      </div>
      
      {/* Decorative Overlay */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
    </footer>
  );
}

function SocialLink({ type, href }: { type: 'instagram' | 'facebook' | 'linkedin', href: string }) {
  const icons = {
    facebook: <svg xmlns="http://www.w3.org/2007/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>,
    instagram: <svg xmlns="http://www.w3.org/2007/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>,
    linkedin: <svg xmlns="http://www.w3.org/2007/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
  };

  return (
    <Link 
      href={href} 
      className="w-12 h-12 rounded-2xl border border-foreground/5 flex items-center justify-center text-foreground/40 hover:bg-foreground hover:text-background hover:scale-110 transition-all duration-500 hover:shadow-2xl hover:shadow-foreground/20"
    >
      {icons[type]}
    </Link>
  );
}

function FooterColumn({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className="space-y-8">
      <h4 className="text-[10px] uppercase font-black tracking-[0.3em] text-foreground/40 italic">{title}</h4>
      <ul className="space-y-4">
        {children}
      </ul>
    </div>
  );
}

function FooterLink({ label, href }: { label: string, href: string }) {
  return (
    <li>
      <Link href={href} className="text-xs font-black uppercase tracking-widest text-foreground/70 hover:text-primary transition-colors flex items-center justify-between group py-1">
        <span>{label}</span>
        <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
      </Link>
    </li>
  );
}

function ContactInfo({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <div className="flex items-center gap-4 text-foreground group cursor-default">
       <div className="w-10 h-10 rounded-xl bg-foreground/[0.03] border border-foreground/5 flex items-center justify-center text-foreground/40 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-500">
          {icon}
       </div>
       <span className="text-xs font-black uppercase tracking-[0.1em] text-foreground/70 italic group-hover:text-foreground transition-colors">{label}</span>
    </div>
  );
}


