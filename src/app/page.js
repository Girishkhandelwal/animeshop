import AnimeBigDealSection from "@/components/home/AnimeBigDealSection";
import AnimeCollections from "@/components/home/AnimeCollections";
import FeaturedDesigns from "@/components/home/FeaturedDesigns";
import FutureProducts from "@/components/home/FutureProducts";
import Hero from "@/components/home/Hero";


export default function Home() {
  return (
    <div className="lg:w-[80%] w-[95%] mx-auto">
      <Hero />
      {/* <AnimeBigDealSection/> */}
      <AnimeCollections />
      <FutureProducts/>
      <FeaturedDesigns/>

    </div>
  );
}
