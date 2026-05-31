import { SlideDeck } from "@/components/deck";
import { CoverSlide } from "@/components/slides/Cover";
import { ProblemSlide } from "@/components/slides/Problem";
import { SolutionSlide } from "@/components/slides/Solution";
import { MarketSlide } from "@/components/slides/Market";
import { ProductSlide } from "@/components/slides/Product";
import { TractionSlide } from "@/components/slides/Traction";
import { BusinessModelSlide } from "@/components/slides/BusinessModel";
import { CompetitionSlide } from "@/components/slides/Competition";
import { TeamSlide } from "@/components/slides/Team";
import { RoadmapSlide } from "@/components/slides/Roadmap";
import { AskSlide } from "@/components/slides/Ask";

export default function Page() {
  return (
    <SlideDeck customizeHref="/customize">
      <CoverSlide />
      <ProblemSlide />
      <SolutionSlide />
      <MarketSlide />
      <ProductSlide />
      <TractionSlide />
      <BusinessModelSlide />
      <CompetitionSlide />
      <TeamSlide />
      <RoadmapSlide />
      <AskSlide />
    </SlideDeck>
  );
}
