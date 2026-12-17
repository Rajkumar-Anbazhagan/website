import { defineType, defineField, defineArrayMember } from 'sanity'

const ctaField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'object',
    fields: [
      defineField({ name: 'label', type: 'string', title: 'Button Label' }),
      defineField({ name: 'href', type: 'string', title: 'URL or Path' }),
    ],
  })

const statMember = defineArrayMember({
  type: 'object',
  fields: [
    defineField({ name: 'value', type: 'string', title: 'Numeric Value (e.g. 36)' }),
    defineField({ name: 'suffix', type: 'string', title: 'Suffix (e.g. +, B+, %)' }),
    defineField({ name: 'label', type: 'string', title: 'Label' }),
  ],
})

const homepageSchema = defineType({
  name: 'homepage',
  title: 'Homepage',
  type: 'document',
  groups: [
    { name: 'hero', title: 'Hero Section' },
    { name: 'difference', title: 'TSI Difference' },
    { name: 'cta', title: 'CTA Strip' },
  ],
  fields: [
    // Hero
    defineField({ name: 'heroHeadline', title: 'Hero Headline', type: 'string', group: 'hero', validation: r => r.required() }),
    defineField({ name: 'heroHeadlineAccent', title: 'Hero Accent Text (gold)', type: 'string', group: 'hero' }),
    defineField({ name: 'heroSubtitle', title: 'Hero Subtitle', type: 'text', rows: 3, group: 'hero' }),
    ctaField('heroPrimaryCta', 'Primary CTA'),
    ctaField('heroSecondaryCta', 'Secondary CTA'),
    defineField({
      name: 'heroStats',
      title: 'Hero Stats (2 shown)',
      type: 'array',
      of: [statMember],
      group: 'hero',
    }),
    defineField({ name: 'heroClients', title: 'Client Chips in Hero', type: 'array', of: [{ type: 'string' }], group: 'hero' }),
    defineField({ name: 'heroCertifications', title: 'Certifications', type: 'array', of: [{ type: 'string' }], group: 'hero' }),

    // Trust bar
    defineField({ name: 'trustBarClients', title: 'Trust Bar Client Names', type: 'array', of: [{ type: 'string' }] }),

    // Stats
    defineField({ name: 'stats', title: 'Stats Bar (4 stats)', type: 'array', of: [statMember] }),

    // Difference section
    defineField({ name: 'differenceHeading', title: 'Difference Heading', type: 'string', group: 'difference' }),
    defineField({ name: 'differenceBody', title: 'Difference Body Paragraph', type: 'text', rows: 4, group: 'difference' }),
    defineField({ name: 'differenceQuote', title: 'Pull Quote', type: 'text', rows: 3, group: 'difference' }),
    defineField({
      name: 'pillars',
      title: 'Pillars (4)',
      type: 'array',
      of: [defineArrayMember({
        type: 'object',
        fields: [
          defineField({ name: 'number', type: 'string', title: 'Number (01-04)' }),
          defineField({ name: 'title', type: 'string', title: 'Pillar Title' }),
          defineField({ name: 'body', type: 'text', rows: 2, title: 'Description' }),
        ],
      })],
      group: 'difference',
      validation: r => r.max(4),
    }),

    // CTA strip
    defineField({ name: 'ctaHeading', title: 'CTA Heading', type: 'string', group: 'cta' }),
    defineField({ name: 'ctaSubheading', title: 'CTA Subheading', type: 'string', group: 'cta' }),
    ctaField('ctaPrimary', 'CTA Primary Button'),
    ctaField('ctaSecondary', 'CTA Secondary Button'),
  ],
})

// Restricts Studio actions for this singleton - create/delete are intentionally
// excluded so editors can only update the one canonical "homepage" document.
// (__experimental_actions is a real, documented Sanity field for singletons that
// is not yet part of the published TS types, so it is spread in after the fact.)
export const homepage = {
  ...homepageSchema,
  __experimental_actions: ['update', 'publish'] as const,
}
