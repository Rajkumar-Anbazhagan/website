import { defineType, defineField, defineArrayMember } from 'sanity'

export const industry = defineType({
  name: 'industry',
  title: 'Industries',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Industry Name', validation: r => r.required() }),
    defineField({ name: 'slug', type: 'slug', title: 'URL Slug', options: { source: 'title', maxLength: 64 }, validation: r => r.required() }),
    defineField({ name: 'icon', type: 'string', title: 'Icon Emoji' }),
    defineField({ name: 'shortDescription', type: 'text', rows: 3, title: 'Card Description' }),
    defineField({ name: 'clients', type: 'array', of: [{ type: 'string' }], title: 'Key Clients' }),
    defineField({ name: 'order', type: 'number', title: 'Display Order' }),
    defineField({ name: 'headline', type: 'string', title: 'Page Headline' }),
    defineField({ name: 'subheadline', type: 'text', rows: 2, title: 'Page Subheadline' }),
    defineField({ name: 'heroImage', type: 'image', title: 'Hero Image', options: { hotspot: true }, fields: [defineField({ name: 'alt', type: 'string', title: 'Alt Text' })] }),
    defineField({ name: 'overview', type: 'text', rows: 5, title: 'Overview' }),
    defineField({
      name: 'challenges',
      title: 'Industry Challenges',
      type: 'array',
      of: [defineArrayMember({
        type: 'object',
        fields: [
          defineField({ name: 'title', type: 'string', title: 'Challenge' }),
          defineField({ name: 'body', type: 'text', rows: 2, title: 'Description' }),
        ],
      })],
    }),
    defineField({
      name: 'solutions',
      title: 'TSI Solutions',
      type: 'array',
      of: [defineArrayMember({
        type: 'object',
        fields: [
          defineField({ name: 'title', type: 'string', title: 'Solution Title' }),
          defineField({ name: 'body', type: 'text', rows: 2, title: 'Description' }),
          defineField({ name: 'serviceRef', type: 'reference', to: [{ type: 'service' }], title: 'Linked Service' }),
        ],
      })],
    }),
    defineField({
      name: 'stats',
      title: 'Industry Stats',
      type: 'array',
      of: [defineArrayMember({
        type: 'object',
        fields: [
          defineField({ name: 'value', type: 'string', title: 'Stat Value' }),
          defineField({ name: 'label', type: 'string', title: 'Stat Label' }),
        ],
      })],
    }),
    defineField({
      name: 'caseStudies',
      title: 'Case Studies',
      type: 'array',
      of: [defineArrayMember({
        type: 'object',
        fields: [
          defineField({ name: 'client', type: 'string', title: 'Client' }),
          defineField({ name: 'challenge', type: 'text', rows: 2, title: 'Challenge' }),
          defineField({ name: 'result', type: 'text', rows: 2, title: 'Result' }),
          defineField({ name: 'metrics', type: 'array', of: [{ type: 'string' }], title: 'Key Metrics' }),
        ],
      })],
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'shortDescription' },
  },
})
