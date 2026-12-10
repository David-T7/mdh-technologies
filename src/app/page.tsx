import { Climb } from "@/components/home/Climb";
import { Lesson } from "@/components/home/Lesson";
import { Opening } from "@/components/home/Opening";
import { HomeBuild, HomeClosing, HomeCompany } from "@/components/home/Rest";

export default function Home() {
  return (
    <>
      <Opening />
      <Lesson />
      <Climb />
      <HomeBuild />
      <HomeCompany />
      <HomeClosing />
    </>
  );
}
