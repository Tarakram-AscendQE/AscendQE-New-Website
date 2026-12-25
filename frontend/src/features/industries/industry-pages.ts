import { FINANCIAL_SERVICES_PAGE } from '@/features/industries/data/financial-services-data';
import { HEALTHCARE_PAGE } from '@/features/industries/data/healthcare-data';
import { TECHNOLOGY_PAGE } from '@/features/industries/data/technology-data';
import type { IndustryPageData, IndustrySlug } from '@/features/industries/types';

export const INDUSTRY_PAGES: Record<IndustrySlug, IndustryPageData> = {
  'financial-services': FINANCIAL_SERVICES_PAGE,
  healthcare: HEALTHCARE_PAGE,
  technology: TECHNOLOGY_PAGE,
};
