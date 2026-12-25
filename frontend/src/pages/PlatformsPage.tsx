import { HeadMeta } from '@/components/seo/HeadMeta';
import pageSeo from '@/data/pageSeo.json';
import { PlatformsContent } from '@/features/platforms/PlatformsContent';

export function PlatformsPage() {
  return (
    <>
      <HeadMeta
        {...pageSeo['/platforms']}
        ogDescription={pageSeo['/platforms'].description}
        twitterDescription={pageSeo['/platforms'].description}
      />
      <PlatformsContent />
    </>
  );
}
