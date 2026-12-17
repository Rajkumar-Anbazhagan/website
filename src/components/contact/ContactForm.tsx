'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { cn } from '@/lib/utils'
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react'

const schema = z.object({
  name: z.string().min(2, 'Please enter your full name').max(100),
  email: z.string().email('Please enter a valid email address').max(254),
  company: z.string().min(1, 'Company name is required').max(100),
  service: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters').max(5000),
})

type FormData = z.infer<typeof schema>

interface ContactFormProps {
  services: string[]
}

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error'

export default function ContactForm({ services }: ContactFormProps): JSX.Element {
  const [status, setStatus] = useState<SubmitStatus>('idle')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData): Promise<void> => {
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Server error')
      setStatus('success')
      reset()
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
        <div className="w-14 h-14 bg-green-50 border border-green-200 rounded-full flex items-center justify-center">
          <CheckCircle size={28} className="text-green-600" />
        </div>
        <div>
          <div className="text-[17px] font-bold text-navy mb-1">Message Sent</div>
          <p className="text-[15px] text-muted max-w-xs leading-relaxed">
            Thank you. A TSI practice lead will respond within one business day.
          </p>
        </div>
        <button
          onClick={() => setStatus('idle')}
          className="text-[14.5px] font-semibold text-gold hover:text-gold/80 mt-2"
        >
          Send another message →
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={(e) => {
        void handleSubmit(onSubmit)(e)
      }}
      noValidate
      className="space-y-5"
    >

      {/* Name + Email */}
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-[13.5px] font-semibold text-navy mb-1.5" htmlFor="name">
            Full Name *
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Jane Smith"
            {...register('name')}
            className={cn(
              'w-full border rounded-md px-3.5 py-2.5 text-[15px] text-navy placeholder:text-muted/50 outline-none transition-colors',
              'focus:border-navy focus:ring-2 focus:ring-navy/10',
              errors.name != null ? 'border-red-400 bg-red-50' : 'border-border bg-white'
            )}
          />
          {errors.name != null && (
            <p className="text-[13px] text-red-600 mt-1 flex items-center gap-1">
              <AlertCircle size={11} />{errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-[13.5px] font-semibold text-navy mb-1.5" htmlFor="email">
            Work Email *
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="jane@company.com"
            {...register('email')}
            className={cn(
              'w-full border rounded-md px-3.5 py-2.5 text-[15px] text-navy placeholder:text-muted/50 outline-none transition-colors',
              'focus:border-navy focus:ring-2 focus:ring-navy/10',
              errors.email != null ? 'border-red-400 bg-red-50' : 'border-border bg-white'
            )}
          />
          {errors.email != null && (
            <p className="text-[13px] text-red-600 mt-1 flex items-center gap-1">
              <AlertCircle size={11} />{errors.email.message}
            </p>
          )}
        </div>
      </div>

      {/* Company + Service */}
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-[13.5px] font-semibold text-navy mb-1.5" htmlFor="company">
            Company *
          </label>
          <input
            id="company"
            type="text"
            autoComplete="organization"
            placeholder="Airline / Bank name"
            {...register('company')}
            className={cn(
              'w-full border rounded-md px-3.5 py-2.5 text-[15px] text-navy placeholder:text-muted/50 outline-none transition-colors',
              'focus:border-navy focus:ring-2 focus:ring-navy/10',
              errors.company != null ? 'border-red-400 bg-red-50' : 'border-border bg-white'
            )}
          />
          {errors.company != null && (
            <p className="text-[13px] text-red-600 mt-1 flex items-center gap-1">
              <AlertCircle size={11} />{errors.company.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-[13.5px] font-semibold text-navy mb-1.5" htmlFor="service">
            Service Interest
          </label>
          <select
            id="service"
            {...register('service')}
            className="w-full border border-border rounded-md px-3.5 py-2.5 text-[15px] text-navy bg-white outline-none focus:border-navy focus:ring-2 focus:ring-navy/10 transition-colors"
          >
            <option value="">Select a practice area</option>
            {services.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="block text-[13.5px] font-semibold text-navy mb-1.5" htmlFor="message">
          Message *
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Describe your challenge or what you're looking to achieve..."
          {...register('message')}
          className={cn(
            'w-full border rounded-md px-3.5 py-2.5 text-[15px] text-navy placeholder:text-muted/50 outline-none transition-colors resize-none',
            'focus:border-navy focus:ring-2 focus:ring-navy/10',
            errors.message != null ? 'border-red-400 bg-red-50' : 'border-border bg-white'
          )}
        />
        {errors.message != null && (
          <p className="text-[13px] text-red-600 mt-1 flex items-center gap-1">
            <AlertCircle size={11} />{errors.message.message}
          </p>
        )}
      </div>

      {/* Error banner */}
      {status === 'error' && (
        <div className="flex items-center gap-2.5 bg-red-50 border border-red-200 rounded-lg p-3.5 text-[14.5px] text-red-700">
          <AlertCircle size={15} className="flex-shrink-0" />
          Failed to send. Please try again or email us directly at info@tpfsoftware.com
        </div>
      )}

      {/* Privacy note */}
      <p className="text-[13px] text-muted leading-relaxed">
        By submitting, you agree to our{' '}
        <a href="/privacy" className="text-gold hover:underline">Privacy Policy</a>.
        We do not sell or share your data. TSI will only contact you regarding your enquiry.
      </p>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting || status === 'loading'}
        className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {(isSubmitting || status === 'loading') ? (
          <>
            <Loader2 size={15} className="animate-spin" />
            Sending…
          </>
        ) : (
          'Send Message'
        )}
      </button>
    </form>
  )
}
