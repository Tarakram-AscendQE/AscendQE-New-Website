import { HeadMeta } from '@/components/seo/HeadMeta';
import pageSeo from '@/data/pageSeo.json';
import { PlatformContent } from '@/features/platforms/PlatformContent';
import { platformPath } from '@/features/platforms/platforms-data';
import type { PlatformSlug } from '@/features/platforms/types';

export function PlatformPage({ slug }: { slug: PlatformSlug }) {
  const seo = pageSeo[platformPath(slug) as keyof typeof pageSeo];
  return (
    <>
      <HeadMeta {...seo} ogDescription={seo.description} twitterDescription={seo.description} />
      <PlatformContent slug={slug} />
    </>
  );
}
