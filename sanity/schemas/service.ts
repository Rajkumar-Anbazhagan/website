import { defineType, defineField, defineArrayMember } from 'sanity'

export const service = defineType({
  name: 'service',
  title: 'Services',
  type: 'document',
  groups: [
    { name: 'card', title: 'Card (Homepage Grid)' },
    { name: 'page', title: 'Full Page Content' },
  ],
  fields: [
    defineField({ name: 'title', title: 'Service Title', type: 'string', group: 'card', validation: r => r.required() }),
    defineField({ name: 'slug', title: 'URL Slug', type: 'slug', options: { source: 'title', maxLength: 64 }, group: 'card', validation: r => r.required() }),
    defineField({ name: 'icon', title: 'Icon Emoji', type: 'string', group: 'card', description: 'Single emoji used in the service card' }),
    defineField({ name: 'shortDescription', title: 'Card Description (2–3 sentences)', type: 'text', rows: 3, group: 'card' }),
    defineField({ name: 'featured', title: 'Featured (navy card)', type: 'boolean', initialValue: false, group: 'card' }),
    defineField({ name: 'order', title: 'Display Order', type: 'number', group: 'card' }),

    // Full page
    defineField({ name: 'headline', title: 'Page Headline', type: 'string', group: 'page' }),
    defineField({ name: 'subheadline', title: 'Page Subheadline', type: 'text', rows: 2, group: 'page' }),
    defineField({ name: 'heroImage', title: 'Hero Image', type: 'image', options: { hotspot: true }, fields: [defineField({ name: 'alt', type: 'string', title: 'Alt Text' })], group: 'page' }),
    defineField({ name: 'overview', title: 'Overview Paragraph', type: 'text', rows: 5, group: 'page' }),
    defineField({
      name: 'capabilities',
      title: 'Capability Areas',
      type: 'array',
      of: [defineArrayMember({
        type: 'object',
        fields: [
          defineField({ name: 'title', type: 'string', title: 'Capability' }),
          defineField({ name: 'body', type: 'text', rows: 2, title: 'Description' }),
        ],
      })],
      group: 'page',
    }),
    defineField({
      name: 'outcomes',
      title: 'Proven Outcomes (metrics)',
      type: 'array',
      of: [defineArrayMember({
        type: 'object',
        fields: [
          defineField({ name: 'metric', type: 'string', title: 'Metric (e.g. 40%)' }),
          defineField({ name: 'description', type: 'string', title: 'What it means' }),
        ],
      })],
      group: 'page',
    }),
    defineField({
      name: 'caseStudies',
      title: 'Case Study Snippets',
      type: 'array',
      of: [defineArrayMember({
        type: 'object',
        fields: [
          defineField({ name: 'client', type: 'string', title: 'Client Name' }),
          defineField({ name: 'industry', type: 'string', title: 'Industry' }),
          defineField({ name: 'challenge', type: 'text', rows: 2, title: 'Challenge' }),
          defineField({ name: 'result', type: 'text', rows: 2, title: 'Result' }),
        ],
      })],
      group: 'page',
    }),
    defineField({
      name: 'relatedServices',
      title: 'Related Services',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'service' }] })],
      group: 'page',
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'shortDescription', media: 'heroImage' },
  },
})
