import type { Metadata } from 'next'
import { redirect } from 'next/navigation'

export const metadata: Metadata = {
  title: 'Company',
}

export default function CompanyPage(): never {
  redirect('/about')
}
