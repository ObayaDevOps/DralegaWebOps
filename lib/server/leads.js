// Server-only helpers for lead-capture API routes. Never import from client code:
// this module reads SANITY_API_WRITE_TOKEN and RESEND_API_KEY.
import {createClient} from '@sanity/client'

export const MAX_LENGTH = 2000
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const writeClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: '2024-01-01',
  useCdn: false,
  token: process.env.SANITY_API_WRITE_TOKEN,
})

export function clean(value) {
  if (typeof value !== 'string') return ''
  return value.trim().slice(0, MAX_LENGTH)
}

export async function sendLeadEmail({subject, replyTo, heading, rows}) {
  const row = (label, value) => (value ? `<p><strong>${label}:</strong> ${value}</p>` : '')
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_ADDRESS || 'onboarding@resend.dev',
      to: process.env.RECIPIENT_ADDRESS,
      reply_to: replyTo,
      subject,
      html: [`<h2>${heading}</h2>`, ...rows.map(([label, value]) => row(label, value))].join('\n'),
    }),
  })
  if (!res.ok) {
    throw new Error(`Resend responded ${res.status}: ${await res.text()}`)
  }
}
