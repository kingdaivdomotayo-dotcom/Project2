import Image from "next/image";
import Homepage from "@/component/homepage";
import Productview from "@/component/productview"
import RoadmapSection from "@/component/RoadmapSection";
import Footer from "@/component/Footer";
export default function Home() {
  return (
    <div>
      <Homepage/> 
      <Productview/>
      <RoadmapSection/>
      <Footer/>
    </div>
  );
}
 