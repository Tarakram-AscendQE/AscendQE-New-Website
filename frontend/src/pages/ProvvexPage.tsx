import { HeadMeta } from '@/components/seo/HeadMeta';
import pageSeo from '@/data/pageSeo.json';
import { ProvvexContent } from '@/features/platforms/ProvvexContent';

export function ProvvexPage() {
  const seo = pageSeo['/platforms/provvex'];
  return (
    <>
      <HeadMeta {...seo} ogDescription={seo.description} twitterDescription={seo.description} />
      <ProvvexContent />
    </>
  );
}
