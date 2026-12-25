import { HeadMeta } from '@/components/seo/HeadMeta';
import pageSeo from '@/data/pageSeo.json';
import { IndustryContent } from '@/features/industries/IndustryContent';
import { industryPath } from '@/features/industries/industries-data';
import type { IndustrySlug } from '@/features/industries/types';

export function IndustryPage({ slug }: { slug: IndustrySlug }) {
  const seo = pageSeo[industryPath(slug) as keyof typeof pageSeo];
  return (
    <>
      <HeadMeta {...seo} ogDescription={seo.description} twitterDescription={seo.description} />
      <IndustryContent slug={slug} />
    </>
  );
}
