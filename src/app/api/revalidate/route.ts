import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath, revalidateTag } from 'next/cache'

// Sanity webhook calls this endpoint to trigger ISR revalidation
export async function POST(req: NextRequest): Promise<NextResponse> {
  const secret = req.headers.get('x-webhook-secret')
  const expectedSecret = process.env['SANITY_WEBHOOK_SECRET']

  if (expectedSecret == null || secret !== expectedSecret) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let body: { _type?: string; slug?: { current?: string } } = {}
  try {
    body = (await req.json()) as typeof body
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const docType = body._type
  const slug = body.slug?.current

  if (docType === 'homepage') {
    revalidatePath('/')
    revalidateTag('homepage')
  } else if (docType === 'service' && slug != null) {
    revalidatePath(`/services/${slug}`)
    revalidatePath('/services')
    revalidateTag('services')
  } else if (docType === 'industry' && slug != null) {
    revalidatePath(`/industries/${slug}`)
    revalidatePath('/industries')
    revalidateTag('industries')
  } else if (docType === 'insight' && slug != null) {
    revalidatePath(`/insights/${slug}`)
    revalidatePath('/insights')
    revalidateTag('insights')
  } else if (docType === 'siteSettings') {
    revalidatePath('/', 'layout')
  } else {
    // Fallback: revalidate everything
    revalidatePath('/', 'layout')
  }

  return NextResponse.json({ revalidated: true, docType, slug }, { status: 200 })
}

export function GET(): NextResponse {
  return NextResponse.json({ error: 'Method Not Allowed' }, { status: 405 })
}
