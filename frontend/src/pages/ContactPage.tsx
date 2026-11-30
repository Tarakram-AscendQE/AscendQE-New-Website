import { HeadMeta } from '@/components/seo/HeadMeta';
import pageSeo from '@/data/pageSeo.json';
import { ContactContent } from '@/features/contact/ContactContent';

export function ContactPage() {
  return (
    <>
      <HeadMeta
        {...pageSeo['/contact']}
        ogDescription={pageSeo['/contact'].description}
        twitterDescription={pageSeo['/contact'].description}
      />
      <ContactContent />
    </>
  );
}
