import { defineType, defineField, defineArrayMember } from 'sanity'

export const insight = defineType({
  name: 'insight',
  title: 'Insights',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', title: 'Title', validation: r => r.required() }),
    defineField({ name: 'slug', type: 'slug', title: 'URL Slug', options: { source: 'title', maxLength: 96 }, validation: r => r.required() }),
    defineField({
      name: 'category',
      type: 'string',
      title: 'Category',
      options: {
        list: [
          'AI & GenAI', 'Data Engineering', 'Data & Analytics',
          'App Modernization', 'Quality Engineering', 'Cloud',
          'Salesforce', 'ServiceNow', 'TPF Modernization',
          'Aviation', 'Banking', 'Lending & Fintech', 'Company',
        ],
      },
    }),
    defineField({ name: 'excerpt', type: 'text', rows: 3, title: 'Excerpt' }),
    defineField({ name: 'publishedAt', type: 'datetime', title: 'Published At' }),
    defineField({ name: 'readTime', type: 'number', title: 'Read Time (minutes)' }),
    defineField({ name: 'heroImage', type: 'image', title: 'Hero Image', options: { hotspot: true }, fields: [defineField({ name: 'alt', type: 'string', title: 'Alt Text' })] }),
    defineField({
      name: 'author',
      type: 'object',
      title: 'Author',
      fields: [
        defineField({ name: 'name', type: 'string', title: 'Name' }),
        defineField({ name: 'title', type: 'string', title: 'Job Title' }),
        defineField({ name: 'avatar', type: 'image', title: 'Avatar', options: { hotspot: true } }),
      ],
    }),
    defineField({
      name: 'body',
      type: 'array',
      title: 'Body Content',
      of: [
        defineArrayMember({ type: 'block' }),
        defineArrayMember({ type: 'image', fields: [defineField({ name: 'alt', type: 'string', title: 'Alt Text' })] }),
      ],
    }),
    defineField({ name: 'tags', type: 'array', of: [{ type: 'string' }], title: 'Tags' }),
    defineField({
      name: 'relatedInsights',
      type: 'array',
      title: 'Related Insights',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'insight' }] })],
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'category', media: 'heroImage' },
  },
})
