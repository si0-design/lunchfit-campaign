import BookShelf from "@/components/BookShelf";
import Countdown from "@/components/Countdown";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import PainPoints from "@/components/PainPoints";
import Schedule from "@/components/Schedule";
import SignupSection from "@/components/SignupSection";

export default function CampaignPage() {
  return (
    <>
      <Hero />
      <main>
        <Countdown />
        <PainPoints />
        <BookShelf />
        <Schedule />
        <SignupSection />
      </main>
      <Footer />
    </>
  );
}
