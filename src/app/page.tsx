export const metadata = {
  title: "Spanish Crosstalk - Nerddy Spanish: Learn the Smart Way",
  description:
    "Master Spanish with Nerdy Spanish. Interactive lessons, real-world practice, and a fun community.",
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
