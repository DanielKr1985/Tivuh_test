import { Hero } from '@/components/home/Hero';
import { FeaturedProperties } from '@/components/home/FeaturedProperties';
import { AgentBio } from '@/components/home/AgentBio';

export function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProperties />
      <AgentBio />
    </>
  );
}
