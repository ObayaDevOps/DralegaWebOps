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
    brief: clean(body.brief),
    budget: clean(body.budget),
    scope: Array.isArray(body.scope) ? body.scope.map(clean).filter(Boolean).slice(0, 20) : [],
  }

  if (!submission.name || !submission.brief || !EMAIL_RE.test(submission.email)) {
    return res.status(400).json({error: 'Name, a valid email, and a brief are required'})
  }

  try {
    await writeClient.create({
      _type: 'contactSubmission',
      name: submission.name,
      email: submission.email,
      building: submission.brief,
      budget: submission.budget,
      scope: submission.scope,
      source: 'start-brief',
      submittedAt: new Date().toISOString(),
    })
  } catch (err) {
    console.error('Failed to store start brief:', err)
    return res.status(500).json({error: 'Could not save your brief'})
  }

  try {
    await sendLeadEmail({
      subject: `New start brief from ${submission.name}`,
      replyTo: submission.email,
      heading: 'New start form brief',
      rows: [
        ['Name', submission.name],
        ['Email', submission.email],
        ['Scope', submission.scope.join(', ')],
        ['Budget', submission.budget],
        ['Brief', submission.brief],
      ],
    })
  } catch (err) {
    // The lead is already stored in Sanity, so don't fail the request
    console.error('Failed to send start brief notification email:', err)
  }

  return res.status(200).json({ok: true})
}
