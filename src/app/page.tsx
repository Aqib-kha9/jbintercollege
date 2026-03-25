import Hero from "@/components/sections/Hero";
import StatsBar from "@/components/sections/StatsBar";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import PrincipalMessage from "@/components/sections/PrincipalMessage";
import ToppersSpotlight from "@/components/sections/ToppersSpotlight";
import Facilities from "@/components/sections/Facilities";
import VirtualTour from "@/components/sections/VirtualTour";
import Testimonials from "@/components/sections/Testimonials";
import Events from "@/components/sections/Events";
import Gallery from "@/components/sections/Gallery";
import MeetTeachers from "@/components/sections/MeetTeachers";
import FAQ from "@/components/sections/FAQ";
import AdmissionsCTA from "@/components/sections/AdmissionsCTA";


export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-background text-foreground font-sans overflow-hidden">
      <div id="home"><Hero /></div>
      <StatsBar />
      <div id="about"><WhyChooseUs /></div>
      <PrincipalMessage />
      <div id="faculty"><MeetTeachers /></div>
      <div id="success"><ToppersSpotlight /></div>
      <div id="campus"><Facilities /></div>
      <VirtualTour />
      <div id="testimonials"><Testimonials /></div>
      <div id="events"><Events /></div>
      <div id="gallery"><Gallery /></div>
      <div id="faq"><FAQ /></div>
      <AdmissionsCTA />
    </div>
  );
}
