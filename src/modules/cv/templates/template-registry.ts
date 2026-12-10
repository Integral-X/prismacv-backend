export interface CvTemplate {
  id: string;
  name: string;
  thumbnail: string;
  hasHeadshot: boolean;
  layout: 'single' | 'two-column';
  category: 'professional' | 'modern' | 'creative';
}

/**
 * Curated catalog of 12 Germany & EU career templates (ExpatDE Career).
 * Covers German tabular Lebenslauf, Berlin tech ATS layouts, DACH executive,
 * Munich two-column engineering, academic/research, and creative studio formats.
 */
export const CV_TEMPLATES: readonly CvTemplate[] = [
  {
    id: 'lebenslauf',
    name: 'DIN Lebenslauf',
    thumbnail: '/images/templates/lebenslauf.svg',
    hasHeadshot: true,
    layout: 'single',
    category: 'professional',
  },
  {
    id: 'berlin-tech',
    name: 'Berlin Tech',
    thumbnail: '/images/templates/berlin-tech.svg',
    hasHeadshot: false,
    layout: 'single',
    category: 'modern',
  },
  {
    id: 'frankfurt-executive',
    name: 'Frankfurt Executive',
    thumbnail: '/images/templates/frankfurt-executive.svg',
    hasHeadshot: true,
    layout: 'single',
    category: 'professional',
  },
  {
    id: 'munich-mittelstand',
    name: 'Munich Engineering',
    thumbnail: '/images/templates/munich-mittelstand.svg',
    hasHeadshot: true,
    layout: 'two-column',
    category: 'professional',
  },
  {
    id: 'hamburg-minimal',
    name: 'Hamburg Minimal',
    thumbnail: '/images/templates/hamburg-minimal.svg',
    hasHeadshot: false,
    layout: 'single',
    category: 'modern',
  },
  {
    id: 'blue-card-compact',
    name: 'Blue Card One-Pager',
    thumbnail: '/images/templates/blue-card-compact.svg',
    hasHeadshot: false,
    layout: 'two-column',
    category: 'modern',
  },
  {
    id: 'heidelberg-academic',
    name: 'Heidelberg Academic',
    thumbnail: '/images/templates/heidelberg-academic.svg',
    hasHeadshot: false,
    layout: 'single',
    category: 'professional',
  },
  {
    id: 'cologne-studio',
    name: 'Cologne Studio',
    thumbnail: '/images/templates/cologne-studio.svg',
    hasHeadshot: true,
    layout: 'two-column',
    category: 'creative',
  },
  {
    id: 'stuttgart-precision',
    name: 'Stuttgart Precision',
    thumbnail: '/images/templates/stuttgart-precision.svg',
    hasHeadshot: true,
    layout: 'single',
    category: 'professional',
  },
  {
    id: 'zurich-classic',
    name: 'DACH Classic',
    thumbnail: '/images/templates/zurich-classic.svg',
    hasHeadshot: true,
    layout: 'single',
    category: 'professional',
  },
  {
    id: 'amsterdam-product',
    name: 'EU Product & Growth',
    thumbnail: '/images/templates/amsterdam-product.svg',
    hasHeadshot: true,
    layout: 'two-column',
    category: 'modern',
  },
  {
    id: 'vienna-editorial',
    name: 'Vienna Editorial',
    thumbnail: '/images/templates/vienna-editorial.svg',
    hasHeadshot: false,
    layout: 'single',
    category: 'creative',
  },
] as const;

export function findTemplateById(id: string): CvTemplate | undefined {
  return CV_TEMPLATES.find(t => t.id === id);
}

export function filterTemplates(options?: {
  layout?: string;
  category?: string;
  hasHeadshot?: boolean;
}): CvTemplate[] {
  if (!options) return [...CV_TEMPLATES];

  return CV_TEMPLATES.filter(t => {
    if (options.layout && t.layout !== options.layout) return false;
    if (options.category && t.category !== options.category) return false;
    if (
      options.hasHeadshot !== undefined &&
      t.hasHeadshot !== options.hasHeadshot
    ) {
      return false;
    }
    return true;
  });
}
