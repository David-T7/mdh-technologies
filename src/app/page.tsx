import {
  Contact,
  Flagship,
  Hero,
  HowWeWork,
  InsideProduct,
  ServicesTeaser,
  TeamSection,
  WhyWeExist,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Flagship />
      <InsideProduct />
      <WhyWeExist />
      <HowWeWork />
      <TeamSection />
      <ServicesTeaser />
      <Contact />
    </>
  );
}
