import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const ContactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().max(254),
  company: z.string().min(1).max(100),
  service: z.string().max(100).optional(),
  message: z.string().min(10).max(5000),
})

// CSRF token check: require Origin/Referer to match site URL
function validateOrigin(req: NextRequest): boolean {
  const origin = req.headers.get('origin')
  const referer = req.headers.get('referer')
  const siteUrl = process.env['NEXT_PUBLIC_SITE_URL'] ?? ''
  if (siteUrl === '') return true // dev mode — skip
  return (
    (origin != null && origin.startsWith(siteUrl)) ||
    (referer != null && referer.startsWith(siteUrl))
  )
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  // Origin validation
  if (!validateOrigin(req)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  // Content-type check
  const contentType = req.headers.get('content-type') ?? ''
  if (!contentType.includes('application/json')) {
    return NextResponse.json({ error: 'Unsupported Media Type' }, { status: 415 })
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  // Validate with Zod
  const result = ContactSchema.safeParse(body)
  if (!result.success) {
    return NextResponse.json(
      { error: 'Validation failed', details: result.error.flatten() },
      { status: 422 }
    )
  }

  const { name, email, company, service, message } = result.data

  // Send email via Resend (or log in dev)
  const resendKey = process.env['RESEND_API_KEY']
  const contactEmail = process.env['CONTACT_EMAIL'] ?? 'info@tpfsoftware.com'

  if (resendKey != null && resendKey !== '') {
    const emailPayload = {
      from: 'TSI Website <no-reply@tpfsoftware.com>',
      to: [contactEmail],
      reply_to: email,
      subject: `New enquiry from ${name} — ${company}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company}`,
        `Service Interest: ${service ?? 'Not specified'}`,
        '',
        `Message:`,
        message,
      ].join('\n'),
    }

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(emailPayload),
    })

    if (!res.ok) {
      console.error('Resend API error:', await res.text())
      return NextResponse.json({ error: 'Failed to send message. Please try again.' }, { status: 502 })
    }
  } else {
    // Dev mode — log to console
    console.warn('[contact] No RESEND_API_KEY — logging submission:')
    console.warn({ name, email, company, service, message })
  }

  return NextResponse.json({ success: true }, { status: 200 })
}

export function GET(): NextResponse {
  return NextResponse.json({ error: 'Method Not Allowed' }, { status: 405, headers: { Allow: 'POST' } })
}
