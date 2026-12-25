import { HeadMeta } from '@/components/seo/HeadMeta';
import pageSeo from '@/data/pageSeo.json';
import { IndustriesContent } from '@/features/industries/IndustriesContent';

export function IndustriesPage() {
  return (
    <>
      <HeadMeta
        {...pageSeo['/industries']}
        ogDescription={pageSeo['/industries'].description}
        twitterDescription={pageSeo['/industries'].description}
      />
      <IndustriesContent />
    </>
  );
}
