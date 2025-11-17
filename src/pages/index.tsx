//import Image from "next/image";
//import { Geist, Geist_Mono } from "next/font/google";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

import Header from "@/components/Header";
import IncomeSection from "@/components/IncomeSection";
import FirstFAQ from "@/components/FistFaq";
import SecondFAQ from "@/components/secondFaq";
import Subscription from "@/components/subscription";
import ThirdFAQ from "@/components/thirdFAQ";
import Footer from "@/components/footer";

export default function Home() {
  const scrollToSubscription = () => {
    const subscriptionSection = document.getElementById("subscription-section");
    if (subscriptionSection) {
      subscriptionSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <main className={poppins.className}>
      <Header onSubscribeClick={scrollToSubscription} />
      <IncomeSection />
      <FirstFAQ />
      <SecondFAQ />
      <Subscription />
      <ThirdFAQ />
      <Footer />
    </main>
  );
}
