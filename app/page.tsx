import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Programs from "@/components/Programs";
import Methodology from "@/components/Methodology";
import CoachBio from "@/components/CoachBio";
import Clients from "@/components/Clients";
import ROI from "@/components/ROI";
import DiscoveryForm from "@/components/DiscoveryForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#1C1917]">
      <Navbar />
      <Hero />
      <Programs />
      <Methodology />
      <CoachBio />
      <Clients />
      <ROI />
      <DiscoveryForm />
      <Footer />
    </main>
  );
}
