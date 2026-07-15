import Hero from "../components/Hero";
import NextRoundCard from "../components/NextRoundCard";

export default function Home() {
  return (
    <>
      <Hero />

      <div className="px-6 pb-16">
        <NextRoundCard />
      </div>
    </>
  );
}