import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './sanity/schemas'

const projectId = process.env['NEXT_PUBLIC_SANITY_PROJECT_ID'] ?? ''
const dataset = process.env['NEXT_PUBLIC_SANITY_DATASET'] ?? 'production'

export default defineConfig({
  name: 'tsi-studio',
  title: 'TSI Website Studio',
  projectId,
  dataset,
  basePath: '/studio',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('TSI Content')
          .items([
            S.listItem().title('Site Settings').id('siteSettings')
              .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
            S.listItem().title('Homepage').id('homepage')
              .child(S.document().schemaType('homepage').documentId('homepage')),
            S.divider(),
            S.documentTypeListItem('service').title('Services'),
            S.documentTypeListItem('industry').title('Industries'),
            S.divider(),
            S.documentTypeListItem('insight').title('Insights / Blog'),
            S.documentTypeListItem('author').title('Authors'),
          ]),
    }),
    visionTool(),
  ],
  schema: { types: schemaTypes },
})
