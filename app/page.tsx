import { allArticles } from '@/lib/content';
import { HomeHero } from '@/components/home/HomeHero';
import { KnowledgeBase } from '@/components/home/KnowledgeBase';
import { QuickReference } from '@/components/home/QuickReference';
export default function Home() {
  const all = allArticles();
  return (
    <>
      <HomeHero all={all} />
      <KnowledgeBase all={all} />
      <QuickReference all={all} />
    </>
  );
}
