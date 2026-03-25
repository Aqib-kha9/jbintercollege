"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Send, 
  User, 
  BookOpen, 
  MessageSquare,
  GraduationCap
} from "lucide-react";
import { Button } from "@/components/ui/button";

type FormType = "enquiry" | "admission";

export default function Contact() {
  const [activeForm, setActiveForm] = useState<FormType>("enquiry");

  return (
    <section id="contact" className="py-24 lg:py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-[1400px]">
        
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left: Contact Info */}
          <div className="lg:w-1/3 space-y-12">
            <div className="space-y-6">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl lg:text-6xl font-black tracking-tighter text-foreground leading-none italic uppercase"
              >
                Get in <span className="text-primary italic font-light lowercase">touch</span>
              </motion.h2>
              <p className="text-foreground/50 font-bold italic normal-case leading-relaxed max-w-sm">
                Have questions about our curriculum or admissions? Reach out to us directly or visit our campus in Soniya Vihar.
              </p>
            </div>

            <div className="space-y-8">
              <ContactDetail 
                icon={<MapPin className="w-5 h-5" />} 
                title="Our Campus" 
                detail="Soniya Vihar 3rd Pusta, New Delhi - 110094" 
              />
              <ContactDetail 
                icon={<Phone className="w-5 h-5" />} 
                title="Phone Number" 
                detail="+91 94121 23456" 
              />
              <ContactDetail 
                icon={<Mail className="w-5 h-5" />} 
                title="Email Address" 
                detail="info@iqrapublicschool.com" 
              />
            </div>

            {/* Social Links placeholder */}
            <div className="flex items-center gap-4 pt-4">
               {['FB', 'IG', 'LI'].map((social) => (
                 <div key={social} className="w-10 h-10 rounded-full bg-foreground/5 border border-foreground/5 flex items-center justify-center text-[10px] font-black hover:bg-primary hover:text-white transition-all cursor-pointer">
                   {social}
                 </div>
               ))}
            </div>
          </div>

          {/* Right: Interactive Form */}
          <div className="lg:w-2/3">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-foreground/[0.02] border border-foreground/5 rounded-[3rem] p-8 lg:p-12 relative overflow-hidden"
            >
              {/* Form Tabs */}
              <div className="flex items-center p-1 bg-foreground/5 rounded-full mb-10 w-fit">
                <button 
                  onClick={() => setActiveForm("enquiry")}
                  className={`px-8 py-3 rounded-full text-xs font-black tracking-widest uppercase transition-all ${activeForm === "enquiry" ? "bg-background text-foreground shadow-xl" : "text-foreground/40 hover:text-foreground/60"}`}
                >
                  General Enquiry
                </button>
                <button 
                  onClick={() => setActiveForm("admission")}
                  className={`px-8 py-3 rounded-full text-xs font-black tracking-widest uppercase transition-all ${activeForm === "admission" ? "bg-background text-foreground shadow-xl" : "text-foreground/40 hover:text-foreground/60"}`}
                >
                  Admission Application
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeForm}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  {activeForm === "enquiry" ? <EnquiryForm /> : <AdmissionForm />}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

function ContactDetail({ icon, title, detail }: { icon: React.ReactNode, title: string, detail: string }) {
  return (
    <div className="flex items-start gap-4 group">
      <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div>
        <h4 className="text-[10px] font-black tracking-widest text-foreground/30 uppercase">{title}</h4>
        <p className="text-sm font-bold text-foreground italic leading-tight mt-1">{detail}</p>
      </div>
    </div>
  );
}

function EnquiryForm() {
  return (
    <form className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input placeholder="Your Full Name" icon={<User className="w-4 h-4" />} />
        <Input placeholder="Email Address" icon={<Mail className="w-4 h-4" />} />
      </div>
      <Input placeholder="Subject" icon={<MessageSquare className="w-4 h-4" />} />
      <div className="relative">
        <textarea 
          placeholder="How can we help you?" 
          rows={5}
          className="w-full bg-background border border-foreground/10 rounded-3xl p-6 text-sm font-bold focus:outline-none focus:border-primary transition-colors resize-none italic"
        />
      </div>
      <Button className="w-full h-14 bg-primary text-primary-foreground rounded-full text-xs font-black tracking-widest uppercase shadow-2xl shadow-primary/20 hover:scale-[1.02] transition-all">
        Send Message <Send className="ml-2 w-4 h-4" />
      </Button>
    </form>
  );
}

function AdmissionForm() {
  return (
    <form className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input placeholder="Student's Name" icon={<GraduationCap className="w-4 h-4" />} />
        <Input placeholder="Parent / Guardian Name" icon={<User className="w-4 h-4" />} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input placeholder="Mobile Number" icon={<Phone className="w-4 h-4" />} />
        <div className="relative group">
          <BookOpen className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/20 group-focus-within:text-primary transition-colors" />
          <select className="w-full bg-background border border-foreground/10 rounded-full h-14 pl-14 pr-6 text-sm font-bold appearance-none italic focus:outline-none focus:border-primary transition-all cursor-pointer">
            <option value="" disabled selected>Grade Applying For</option>
            {['Nursery', 'LKG', 'UKG', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8'].map(grade => (
              <option key={grade} value={grade}>{grade}</option>
            ))}
          </select>
        </div>
      </div>
      <Button className="w-full h-14 bg-primary text-primary-foreground rounded-full text-xs font-black tracking-widest uppercase shadow-2xl shadow-primary/20 hover:scale-[1.02] transition-all">
        Submit Application <Send className="ml-2 w-4 h-4" />
      </Button>
      <p className="text-[10px] text-center text-foreground/30 font-bold uppercase tracking-widest">
        Our admission counselor will contact you within 24 hours.
      </p>
    </form>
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
        className="w-full bg-background border border-foreground/10 rounded-full h-14 pl-14 pr-6 text-sm font-bold focus:outline-none focus:border-primary transition-all placeholder:text-foreground/20 italic"
      />
    </div>
  );
}
