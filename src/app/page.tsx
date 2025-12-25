import { auth } from "@/auth";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import ProgramHighlights from "@/components/landing/ProgramHighlights";
import FeaturesSection from "@/components/landing/FeaturesSection";
import Footer from "@/components/landing/Footer";

export default async function Home() {
  const session = await auth();
  const isLoggedIn = !!session?.user;
  const userRole = session?.user?.role;

  return (
      <main className="min-h-screen bg-midnight-950 font-sans selection:bg-gold-500 selection:text-midnight-900">
          <Navbar isLoggedIn={isLoggedIn} userRole={userRole} />
          <HeroSection />
          <ProgramHighlights />
          <FeaturesSection />
          <Footer />
      </main>
  );
}
