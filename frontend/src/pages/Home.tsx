import React from "react";
import AnimatedHero from "../components/AnimatedHero";
import FeaturedJobs from "../components/FeaturedJobs";
import CategoryPills from "../components/CategoryPills";

const Home: React.FC = () => {
  return (
    <>
      <AnimatedHero />
      <FeaturedJobs />
      <CategoryPills />
    </>
  );
};

export default Home;
