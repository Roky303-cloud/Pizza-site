import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import PromoCarousel from "@/components/PromoCarousel";
import Deals from "@/components/Deals";
import Popular from "@/components/Popular";
import BuildYourOwn from "@/components/BuildYourOwn";
import Tracker from "@/components/Tracker";
import Promises from "@/components/Promises";
import AppBanner from "@/components/AppBanner";
import Rewards from "@/components/Rewards";
import Faq from "@/components/Faq";
import Newsletter from "@/components/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <PromoCarousel />
      <Deals />
      <Popular />
      <BuildYourOwn />
      <Tracker />
      <Promises />
      <AppBanner />
      <Rewards />
      <Faq />
      <Newsletter />
    </>
  );
}
