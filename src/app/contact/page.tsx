"use client";

import { motion } from "framer-motion";
import { User, Mail, MessageSquare, Send, MapPin, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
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
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-foreground italic leading-none uppercase">
              Get in <span className="text-primary italic font-light lowercase">touch</span>
            </h1>
            <p className="text-foreground/50 font-bold italic max-w-2xl mx-auto leading-relaxed">
              We&apos;re here to help you. Whether you have a question about admissions, student life, or anything else, our team is ready to answer.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-[1400px]">
          <div className="flex flex-col lg:flex-row gap-20">
            
            {/* Left: Contact Info */}
            <div className="w-full lg:w-2/5 space-y-16">
              <div className="space-y-12">
                <ContactInfo 
                  icon={<MapPin className="w-6 h-6" />}
                  title="Our Address"
                  content="Soniya Vihar 3rd Pusta, New Delhi - 110094"
                  subcontent="Delhi, India"
                />
                <ContactInfo 
                  icon={<Phone className="w-6 h-6" />}
                  title="Contact Details"
                  content="+91 94121 23456"
                  subcontent="Mon-Fri (8:00 AM - 2:00 PM)"
                />
                <ContactInfo 
                  icon={<Mail className="w-6 h-6" />}
                  title="Email Inquiry"
                  content="info@iqrapublicschool.com"
                  subcontent="We usually reply within 24 hours"
                />
              </div>

              {/* Social Channels */}
              <div className="space-y-6">
                <h3 className="text-[10px] font-black tracking-[0.3em] uppercase text-foreground/30">Official Channels</h3>
                <div className="flex gap-4">
                  {['Facebook', 'Instagram', 'LinkedIn'].map(social => (
                    <button key={social} className="px-6 py-3 rounded-full bg-foreground/[0.03] border border-foreground/10 text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all">
                      {social}
                    </button>
                  ))}
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="h-64 rounded-[2.5rem] bg-foreground/[0.02] border border-foreground/5 flex items-center justify-center p-8 grayscale hover:grayscale-0 transition-all cursor-pointer group">
                 <div className="text-center group-hover:scale-105 transition-transform">
                   <MapPin className="w-10 h-10 text-primary mx-auto mb-4" />
                   <p className="text-sm font-black italic uppercase">Open in Google Maps</p>
                 </div>
              </div>
            </div>

            {/* Right: Message Form */}
            <motion.div 
               initial={{ opacity: 0, x: 20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="w-full lg:w-3/5 bg-foreground/[0.02] border border-foreground/5 rounded-[3.5rem] p-8 md:p-12 lg:p-16"
            >
              <div className="mb-12">
                <h2 className="text-3xl font-black tracking-tighter italic uppercase mb-2">Send a Message</h2>
                <p className="text-foreground/40 text-[10px] font-bold tracking-widest uppercase">Quick Enquiry Form</p>
              </div>

              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <Input placeholder="Full Name" icon={<User className="w-4 h-4" />} />
                  <Input placeholder="Email Address" icon={<Mail className="w-4 h-4" />} />
                </div>
                <Input placeholder="Subject of Enquiry" icon={<MessageSquare className="w-4 h-4" />} />
                <div className="relative">
                  <textarea 
                    placeholder="Tell us more about your query..." 
                    rows={6}
                    className="w-full bg-background border border-foreground/10 rounded-[2rem] p-6 text-sm font-bold focus:outline-none focus:border-primary transition-colors resize-none italic"
                  />
                </div>
                <Button className="w-full h-16 bg-primary text-primary-foreground rounded-full text-xs font-black tracking-widest uppercase shadow-2xl shadow-primary/20 hover:scale-[1.01] transition-all">
                  Send Message <Send className="ml-2 w-4 h-4" />
                </Button>
              </form>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}

function ContactInfo({ icon, title, content, subcontent }: { icon: React.ReactNode, title: string, content: string, subcontent: string }) {
  return (
    <div className="flex gap-6 group">
      <div className="w-14 h-14 rounded-3xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div className="space-y-1">
        <h4 className="text-[10px] font-black tracking-widest text-foreground/30 uppercase">{title}</h4>
        <p className="text-xl font-bold italic text-foreground tracking-tight leading-tight">{content}</p>
        <p className="text-xs font-bold italic text-foreground/40">{subcontent}</p>
      </div>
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
