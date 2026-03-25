"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { GraduationCap, Menu, X, PhoneCall } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
 
  { title: "About", href: "/#about" },
  { title: "Faculty", href: "/#faculty" },
  { title: "Success", href: "/#success" },
  { title: "Campus", href: "/#campus" },
  { title: "Curriculum", href: "/curriculum" },
  { title: "Gallery", href: "/#gallery" },
  { title: "Notices", href: "/#events" },
  { title: "FAQ", href: "/#faq" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 border-b",
        isScrolled
          ? "bg-background/80 backdrop-blur-xl border-foreground/10 h-16 shadow-sm"
          : "bg-transparent border-transparent h-18"
      )}
    >
      <div className="container mx-auto px-2 sm:px-2 lg:px-3 h-full flex items-center justify-between max-w-[1400px]">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground transition-transform group-hover:scale-105">
            <GraduationCap className="h-4 w-4 stroke-[1.5]" />
          </div>
          <span className="font-heading text-sm sm:text-lg font-bold tracking-tight text-foreground block whitespace-nowrap">
            IQRA PUBLIC SCHOOL
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex lg:items-center lg:gap-4 absolute left-1/2 -translate-x-1/2">
          <NavigationMenu>
            <NavigationMenuList className="gap-0.5">
              {navLinks.map((link) => (
                <NavigationMenuItem key={link.title}>
                  <NavigationMenuLink
                    href={link.href}
                    className={cn(
                      navigationMenuTriggerStyle(),
                      "bg-transparent hover:bg-foreground/5 text-[10px] font-black tracking-widest uppercase text-foreground/50 hover:text-foreground rounded-full transition-colors h-9 px-3"
                    )}
                  >
                    {link.title}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Desktop Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/contact">
            <Button
              variant="outline"
              className="border-foreground/10 hover:bg-foreground/5 font-black px-5 h-9 text-[10px] tracking-widest uppercase rounded-full transition-all"
            >
              Contact Us <PhoneCall className="ml-2 h-3 w-3 opacity-50" />
            </Button>
          </Link>
          <Link href="/admissions">
            <Button
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-black px-6 h-9 text-[10px] tracking-widest uppercase rounded-full transition-transform hover:scale-105 shadow-lg shadow-primary/20"
            >
              Admissions
            </Button>
          </Link>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          className="inline-flex items-center justify-center p-2 text-foreground lg:hidden hover:bg-foreground/5 rounded-full transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="h-5 w-5 stroke-[2]" /> : <Menu className="h-5 w-5 stroke-[2]" />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-foreground/5 bg-background overflow-hidden"
          >
            <div className="space-y-0 p-4">
              {navLinks.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  className="block px-6 py-4 text-xs font-black tracking-widest uppercase text-foreground/50 border-b border-foreground/5 hover:bg-foreground/5 transition-colors rounded-xl mx-2"
                  onClick={() => setIsOpen(false)}
                >
                  {link.title}
                </Link>
              ))}

              <div className="grid grid-cols-1 gap-3 mt-6 px-4 pb-6">
                <Link href="/contact" onClick={() => setIsOpen(false)}>
                  <Button
                    variant="outline"
                    className="w-full border-foreground/10 text-foreground font-black py-6 rounded-full text-[10px] tracking-widest uppercase"
                  >
                    Contact Us
                  </Button>
                </Link>
                <Link href="/admissions" onClick={() => setIsOpen(false)}>
                  <Button
                    className="w-full bg-primary text-primary-foreground font-black py-6 rounded-full text-[10px] tracking-widest uppercase shadow-xl"
                  >
                    Apply Now
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
