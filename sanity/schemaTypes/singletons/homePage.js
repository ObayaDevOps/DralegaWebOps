import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  fields: [
    defineField({
      name: 'hero',
      type: 'object',
      title: 'Hero',
      fields: [
        defineField({name: 'heading', type: 'string', title: 'Heading line 1'}),
        defineField({name: 'headingLine2', type: 'string', title: 'Heading line 2'}),
        defineField({name: 'headingEmphasis', type: 'string', title: 'Heading emphasis word (italicised)'}),
        defineField({name: 'headingTail', type: 'string', title: 'Heading tail (after emphasis on final line)'}),
        defineField({name: 'tagline', type: 'text', title: 'Tagline (allows line breaks)', rows: 2}),
        defineField({name: 'credential1', type: 'string', title: 'Credential line 1'}),
        defineField({name: 'credential2', type: 'string', title: 'Credential line 2'}),
        defineField({name: 'ctaPrimary', type: 'ctaButton', title: 'Primary CTA'}),
        defineField({name: 'ctaSecondary', type: 'ctaButton', title: 'Secondary CTA'}),
        defineField({name: 'marqueeItems', type: 'array', title: 'Marquee items', of: [{type: 'string'}]}),
      ],
    }),
    defineField({
      name: 'workSection',
      type: 'object',
      title: 'Work Section',
      fields: [
        defineField({name: 'eyebrow', type: 'string', title: 'Eyebrow (e.g. /SECTION 01 — WORK)'}),
        defineField({name: 'heading', type: 'string', title: 'Heading line 1'}),
        defineField({name: 'headingEmphasis', type: 'string', title: 'Heading emphasis (line 2, italicised)'}),
        defineField({name: 'headingTail', type: 'string', title: 'Heading tail (rest of line 2)'}),
        defineField({name: 'indexLink', type: 'ctaButton', title: 'Index link (mobile bottom)'}),
      ],
    }),
    defineField({
      name: 'studioSection',
      type: 'object',
      title: 'Studio Section',
      fields: [
        defineField({name: 'eyebrow', type: 'string', title: 'Eyebrow'}),
        defineField({name: 'body', type: 'text', title: 'Body copy', rows: 4}),
        defineField({name: 'bodyEmphasis', type: 'string', title: 'Body emphasis (italicised tail)'}),
        defineField({
          name: 'stats',
          type: 'array',
          title: 'Stats',
          of: [{type: 'object', fields: [
            {name: 'label', type: 'string', title: 'Label'},
            {name: 'value', type: 'string', title: 'Value'},
          ]}],
        }),
        defineField({
          name: 'capabilities',
          type: 'array',
          title: 'Capabilities',
          of: [{type: 'stackCategory'}],
        }),
      ],
    }),
    defineField({
      name: 'startSection',
      type: 'object',
      title: 'Start Section',
      fields: [
        defineField({name: 'eyebrow', type: 'string', title: 'Eyebrow'}),
        defineField({name: 'heading', type: 'string', title: 'Heading line 1'}),
        defineField({name: 'headingEmphasis', type: 'string', title: 'Heading emphasis (italicised)'}),
        defineField({name: 'scopeOptions', type: 'array', title: 'Scope options', of: [{type: 'string'}]}),
        defineField({name: 'budgetOptions', type: 'array', title: 'Budget options', of: [{type: 'string'}]}),
        defineField({name: 'submitLabel', type: 'string', title: 'Submit button label'}),
        defineField({name: 'successMessage', type: 'text', title: 'Success message', rows: 2}),
      ],
    }),
    defineField({
      name: 'featuresSection',
      type: 'object',
      title: 'Features Section',
      fields: [
        defineField({name: 'eyebrow', type: 'string', title: 'Eyebrow label'}),
        defineField({
          name: 'layers',
          type: 'array',
          title: 'Feature layers',
          description: 'First layer: image left, text right. Second layer: text left, image right.',
          of: [{
            type: 'object',
            title: 'Feature layer',
            fields: [
              defineField({name: 'label', type: 'string', title: 'Label (e.g. META API)'}),
              defineField({name: 'heading', type: 'string', title: 'Heading'}),
              defineField({name: 'subheading', type: 'string', title: 'Subheading'}),
              defineField({
                name: 'bullets',
                type: 'array',
                title: 'Bullet points',
                of: [{type: 'string'}],
              }),
              defineField({
                name: 'image',
                type: 'image',
                title: 'Screenshot (mobile)',
                options: {hotspot: true},
              }),
              defineField({name: 'imageAlt', type: 'string', title: 'Image alt text'}),
              defineField({name: 'imageCaption', type: 'string', title: 'Image caption (displayed below)'}),
            ],
            preview: {select: {title: 'label', subtitle: 'heading'}},
          }],
          validation: (Rule) => Rule.max(4),
        }),
      ],
    }),
    defineField({
      name: 'featuredProjects',
      title: 'Featured Projects',
      type: 'array',
      description: 'Drag to reorder. These projects appear on the homepage work grid.',
      of: [
        {
          type: 'reference',
          to: [{type: 'project'}],
        },
      ],
      validation: (Rule) => Rule.unique(),
    }),
  ],
  preview: {prepare: () => ({title: 'Home Page'})},
})
