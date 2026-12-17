import Link from 'next/link'

export default function NotFound(): JSX.Element {
  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="text-center max-w-md px-6">
        <div className="text-[72px] font-black text-navy/10 leading-none mb-4">404</div>
        <div className="w-10 h-[3px] bg-gold rounded-full mx-auto mb-6" />
        <h1 className="text-[26px] font-bold text-navy mb-3">Page Not Found</h1>
        <p className="text-[15px] text-muted leading-[1.75] mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link href="/" className="btn-primary">Go to Homepage</Link>
          <Link href="/contact" className="btn-secondary">Contact Us</Link>
        </div>
      </div>
    </div>
  )
}
