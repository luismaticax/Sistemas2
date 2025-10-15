export const metadata = {
  title: "NerdySpanish Crosstalk - Learn Spanish Through Comprehensible Input",
  description:
    "Master Spanish with NerdySpanish's Crosstalk method. Learn through live comprehensible input conversations - speak English while hearing Spanish. Perfect for beginners and intermediate learners.",
  alternates: {
    canonical: "https://nerdyspanish.com/",
  },
};

import Header from "@/app/features/landing/components/Header";
import Hero from "@/app/features/landing/components/Hero";
import CTAwithLine from "@/app/features/landing/components/CTAwithLine";
import GroupTable from "@/app/features/landing/components/GroupTable";
import Difficulty from "./features/landing/components/Difficulty";
import Expectation from "./features/landing/components/Expectation";
import Pricing from "./features/landing/components/Pricing";
import TryNowFree from "./features/landing/components/TryNowFree";
import Footer from "./features/landing/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <TryNowFree />
      <CTAwithLine />
      <GroupTable />
      <Difficulty />
      <Expectation />
      <Pricing />

      <Footer />
    </>
  );
}
