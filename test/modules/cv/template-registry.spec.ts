import {
  CV_TEMPLATES,
  findTemplateById,
  filterTemplates,
} from '../../../src/modules/cv/templates/template-registry';

describe('Template Registry', () => {
  it('should contain 12 curated templates', () => {
    expect(CV_TEMPLATES).toHaveLength(12);
  });

  it('should have unique IDs and unique thumbnails', () => {
    const ids = CV_TEMPLATES.map(t => t.id);
    const thumbnails = CV_TEMPLATES.map(t => t.thumbnail);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(thumbnails).size).toBe(thumbnails.length);
  });

  describe('findTemplateById', () => {
    it('should return the DIN Lebenslauf template', () => {
      const template = findTemplateById('lebenslauf');
      expect(template).toBeDefined();
      expect(template!.id).toBe('lebenslauf');
      expect(template!.name).toBe('DIN Lebenslauf');
      expect(template!.hasHeadshot).toBe(true);
      expect(template!.layout).toBe('single');
    });

    it('should return Berlin Tech template', () => {
      const template = findTemplateById('berlin-tech');
      expect(template).toBeDefined();
      expect(template!.name).toBe('Berlin Tech');
      expect(template!.layout).toBe('single');
      expect(template!.category).toBe('modern');
    });

    it('should return undefined for non-existent ID', () => {
      expect(findTemplateById('nonexistent')).toBeUndefined();
    });
  });

  describe('filterTemplates', () => {
    it('should return all 12 templates with no filters', () => {
      expect(filterTemplates()).toHaveLength(12);
    });

    it('should filter by layout', () => {
      const single = filterTemplates({ layout: 'single' });
      expect(single.every(t => t.layout === 'single')).toBe(true);
      expect(single.length).toBeGreaterThan(0);
    });

    it('should filter by category', () => {
      const modern = filterTemplates({ category: 'modern' });
      expect(modern.every(t => t.category === 'modern')).toBe(true);
      expect(modern.length).toBeGreaterThan(0);
    });

    it('should filter by hasHeadshot', () => {
      const withHeadshot = filterTemplates({ hasHeadshot: true });
      expect(withHeadshot.every(t => t.hasHeadshot === true)).toBe(true);
    });

    it('should combine multiple filters', () => {
      const result = filterTemplates({
        layout: 'single',
        category: 'professional',
      });
      expect(
        result.every(
          t => t.layout === 'single' && t.category === 'professional',
        ),
      ).toBe(true);
    });
  });
});
