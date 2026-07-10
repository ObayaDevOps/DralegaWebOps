import {EMAIL_RE, clean, sendLeadEmail, writeClient} from '../../lib/server/leads'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({error: 'Method not allowed'})
  }

  const body = req.body || {}

  // Honeypot: real users never fill this field
  if (body.website) {
    return res.status(200).json({ok: true})
  }

  const submission = {
    name: clean(body.name),
    email: clean(body.email),
    business: clean(body.business),
    building: clean(body.building),
    budget: clean(body.budget),
    timeline: clean(body.timeline),
  }

  if (!submission.name || !submission.building || !EMAIL_RE.test(submission.email)) {
    return res.status(400).json({error: 'Name, a valid email, and project description are required'})
  }

  try {
    await writeClient.create({
      _type: 'contactSubmission',
      ...submission,
      source: 'contact',
      submittedAt: new Date().toISOString(),
    })
  } catch (err) {
    console.error('Failed to store contact submission:', err)
    return res.status(500).json({error: 'Could not save your message'})
  }

  try {
    await sendLeadEmail({
      subject: `New project brief from ${submission.name}${submission.business ? ` (${submission.business})` : ''}`,
      replyTo: submission.email,
      heading: 'New contact form submission',
      rows: [
        ['Name', submission.name],
        ['Email', submission.email],
        ['Business', submission.business],
        ['Building', submission.building],
        ['Budget', submission.budget],
        ['Timeline', submission.timeline],
      ],
    })
  } catch (err) {
    // The lead is already stored in Sanity, so don't fail the request
    console.error('Failed to send contact notification email:', err)
  }

  return res.status(200).json({ok: true})
}
