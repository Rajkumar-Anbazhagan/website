import { defineType, defineField } from 'sanity'

export const author = defineType({
  name: 'author',
  title: 'Authors',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', title: 'Name', validation: r => r.required() }),
    defineField({ name: 'title', type: 'string', title: 'Job Title' }),
    defineField({ name: 'bio', type: 'text', rows: 3, title: 'Bio' }),
    defineField({ name: 'avatar', type: 'image', title: 'Avatar', options: { hotspot: true } }),
    defineField({ name: 'linkedin', type: 'url', title: 'LinkedIn URL' }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'title', media: 'avatar' },
  },
})
