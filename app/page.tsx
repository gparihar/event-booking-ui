import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Events from "@/components/Events";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-orange-500/20 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <Navbar />
        <Hero />
        <Events />
        <Footer />
      </div>
    </main>
  );
}