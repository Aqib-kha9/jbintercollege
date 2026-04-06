"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Plus, Minus, HelpCircle, MessageCircle } from "lucide-react";

const faqData = [
  {
    id: 1,
    category: "Admissions",
    question: "What is the age criteria for Nursery and KG admissions?",
    answer: "For Nursery, the child should be 3+ years old by March 31st of the academic year. For KG, the criteria is 4+ years. We follow a child-centric approach and ensure a gentle transition for our youngest learners."
  },
  {
    id: 2,
    category: "Fee Structure",
    question: "How can parents pay the school fees? Are there installments?",
    answer: "Fees can be paid online via our dedicated Parent Portal or offline at the school office. We offer a quarterly payment schedule (4 installments per year) to make it convenient for parents."
  },
  {
    id: 3,
    category: "Transportation",
    question: "Does the school provide transport? Is it safe?",
    answer: "Yes, we have a fleet of GPS-enabled buses covering major routes in Nagina and surrounding areas. Each bus has a dedicated attendant and all our drivers are strictly vetted for safety."
  },
  {
    id: 4,
    category: "Curriculum",
    question: "What curriculum does J.B Inter Collage follow?",
    answer: "We follow the NCERT/CBSE aligned curriculum, blended with our unique moral development program. Our focus is on holistic growth, combining academic rigour with character building."
  },
  {
    id: 5,
    category: "Uniforms",
    question: "Where can we purchase the school uniform and books?",
    answer: "To maintain consistency, authorized vendors are listed in our annual prospectus. You can also find the list on the Parent Portal or visit the school office for recommendation."
  },
  {
    id: 6,
    category: "Academics",
    question: "Are there extra-curricular activities for primary students?",
    answer: "Absolutely! We have dedicated periods for Robotics, Art, Public Speaking, and Sports. We believe in developing well-rounded individuals from a very young age."
  }
];

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <section className="relative w-full py-24 lg:py-32 bg-background overflow-hidden border-t border-foreground/5 font-heading lowercase">
      <div className="container mx-auto px-2 lg:px-3 max-w-[1400px]">
        
        {/* Header - Aligned to Site Aesthetic */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="flex flex-col items-start space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-foreground/40 uppercase">Help Center</span>
            </div>
            <h2 className="text-4xl lg:text-7xl font-black tracking-tighter text-foreground leading-[0.85] normal-case">
              Common <br />
              <span className="text-secondary italic font-light lowercase">parent </span>Queries
            </h2>
          </div>
          <div className="flex flex-col items-start md:items-end gap-2 opacity-40 italic">
            <span className="text-[10px] font-black uppercase tracking-widest leading-none">Response Desk</span>
            <span className="text-[8px] font-bold">24/7 Digital Support Portal</span>
          </div>
        </div>

        {/* FAQ Grid / Accordion Layout */}
        <div className="w-full">
          
          {/* Accordion List */}
          <div className="flex flex-col pt-2 mb-20">
             {faqData.map((item, i) => (
               <motion.div
                 key={item.id}
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.1 }}
                 className={`border-b border-foreground/10 group overflow-hidden`}
                 style={{ willChange: "transform" }}
               >
                 <button
                   onClick={() => setOpenId(openId === item.id ? null : item.id)}
                   className="w-full flex items-center justify-between py-8 text-left focus:outline-none"
                 >
                   <div className="flex flex-col gap-2">
                      <span className="text-[8px] font-black tracking-widest text-primary uppercase">{item.category}</span>
                      <h3 className={`text-xl md:text-2xl font-black tracking-tighter transition-all duration-300 ${openId === item.id ? 'italic text-primary' : 'text-foreground hover:text-foreground/70'}`}>
                        {item.question}
                      </h3>
                   </div>
                   <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-500 ${openId === item.id ? 'bg-primary border-primary rotate-180' : 'bg-transparent border-foreground/10'}`}>
                      {openId === item.id ? <Minus className="w-4 h-4 text-white" /> : <Plus className="w-4 h-4 text-foreground/40" />}
                   </div>
                 </button>

                 <AnimatePresence>
                   {openId === item.id && (
                     <motion.div
                       initial={{ height: 0, opacity: 0 }}
                       animate={{ height: "auto", opacity: 1 }}
                       exit={{ height: 0, opacity: 0 }}
                       transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                     >
                       <div className="pb-10 pt-2 lg:pr-24">
                          <p className="text-sm md:text-base text-foreground/50 font-bold normal-case italic leading-relaxed">
                            {item.answer}
                          </p>
                       </div>
                     </motion.div>
                   )}
                 </AnimatePresence>
               </motion.div>
             ))}
          </div>

          {/* Bottom CTA Block (Repositioned) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
             <div className="p-6 lg:p-8 rounded-[2.5rem] bg-foreground/[0.02] border border-foreground/5 relative overflow-hidden group flex flex-col md:flex-row md:items-center justify-between gap-10">
                <div className="relative z-10 flex flex-col gap-5 max-w-2xl">
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center">
                         <HelpCircle className="w-6 h-6 text-foreground" />
                      </div>
                      <h4 className="text-3xl lg:text-5xl font-black text-foreground tracking-tighter leading-none italic">
                        Still have questions?
                      </h4>
                   </div>
                   <p className="text-sm md:text-base text-foreground/50 font-bold normal-case italic leading-relaxed">
                     Our admission counsellors are here to help you make the best decision for your child. Reach out to us for a personalized consultation regarding your child's future at J.B Inter Collage.
                   </p>
                </div>

                <div className="relative z-10 shrink-0">
                   <button className="flex items-center gap-5 bg-primary text-primary-foreground px-10 py-5 rounded-full text-xs font-black tracking-widest uppercase hover:scale-105 transition-transform shadow-2xl shadow-primary/20">
                      Connect via WhatsApp <MessageCircle className="w-6 h-6 fill-primary-foreground text-primary" />
                   </button>
                </div>

                {/* Abstract Shape */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-secondary opacity-10 rounded-full translate-x-1/4 -translate-y-1/4 blur-[100px] pointer-events-none" />
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
