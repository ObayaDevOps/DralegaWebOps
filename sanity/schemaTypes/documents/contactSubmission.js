import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'contactSubmission',
  title: 'Contact Submission',
  type: 'document',
  readOnly: true,
  fields: [
    defineField({name: 'name', type: 'string', title: 'Name'}),
    defineField({name: 'email', type: 'string', title: 'Email'}),
    defineField({name: 'business', type: 'string', title: 'Business name'}),
    defineField({name: 'building', type: 'text', title: 'What are they building?', rows: 4}),
    defineField({name: 'budget', type: 'string', title: 'Budget range'}),
    defineField({name: 'scope', type: 'array', title: 'Project scope', of: [{type: 'string'}]}),
    defineField({name: 'timeline', type: 'string', title: 'Launch timeline'}),
    defineField({name: 'source', type: 'string', title: 'Source form'}),
    defineField({name: 'submittedAt', type: 'datetime', title: 'Submitted at'}),
  ],
  preview: {
    select: {title: 'name', subtitle: 'submittedAt', description: 'building'},
  },
  orderings: [{
    title: 'Newest first',
    name: 'submittedAtDesc',
    by: [{field: 'submittedAt', direction: 'desc'}],
  }],
})
