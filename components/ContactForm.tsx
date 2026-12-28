'use client'

import { useEffect, useId, useMemo, useState } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useLocale, useTranslations } from 'next-intl'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'

type FormData = {
  name: string
  email: string
  nachricht: string
  telefon?: string
  betreff?: string
  website?: string
}

const formOpenedAt = new Map<string, number>()

type Props = {
  typ?: 'kontakt' | 'mitmachen' | 'gruendung' | 'koerperarbeit'
  betreff?: string
  placeholder?: string
  variant?: 'editorial'
}

export function ContactForm({ typ = 'kontakt', betreff, placeholder, variant }: Props) {
  const t = useTranslations('common')
  const locale = useLocale()
  const editorial = variant === 'editorial'
  const formId = useId()
  useEffect(() => {
    formOpenedAt.set(formId, Date.now())
    return () => { formOpenedAt.delete(formId) }
  }, [formId])
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [serverFehler, setServerFehler] = useState<string | null>(null)

  const schema = useMemo(() => z.object({
    name: z.string().trim().min(2, t('form.fehlerName')).max(120, t('form.fehlerNameLang')),
    email: z.string().trim().email(t('form.fehlerEmail')).max(200, t('form.fehlerEmailLang')),
    nachricht: z.string().trim().min(10, t('form.fehlerNachricht')).max(5000, t('form.fehlerNachrichtLang')),
    telefon: z.string().max(40, t('form.fehlerTelefon')).optional(),
    betreff: z.string().max(200, t('form.fehlerBetreff')).optional(),
    website: z.string().optional(),
  }), [t])

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { betreff: betreff || '' },
  })

  const onSubmit = async (data: FormData) => {
    setStatus('loading')
    setServerFehler(null)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, typ, startedAt: formOpenedAt.get(formId) }),
      })
      const antwort = await res.json().catch(() => null)
      // Nur bei 2xx und success:true als gesendet anzeigen, sonst immer Fehlermeldung
      if (res.ok && antwort?.success === true) {
        setStatus('success')
        reset()
      } else {
        setServerFehler(typeof antwort?.error === 'string' ? antwort.error : null)
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const inputStyle: React.CSSProperties = editorial
    ? {
        width: '100%',
        padding: '0.85rem 1rem',
        border: '1px solid var(--ink)',
        borderRadius: 0,
        fontFamily: 'var(--serif)',
        fontSize: '1.15rem',
        lineHeight: 1.4,
        color: 'var(--ink)',
        background: 'transparent',
      }
    : {
        width: '100%',
        padding: '0.75rem 1rem',
        // sichtbarer Rahmen (Kontrast ≥ 3:1 auf Weiß); Fokusring kommt aus globals.css (:focus-visible)
        border: '1.5px solid rgba(43, 22, 48, 0.5)',
        borderRadius: 8,
        fontFamily: 'var(--font-garamond)',
        fontSize: '1rem',
        color: 'var(--btb-dunkel)',
        background: 'var(--btb-weiss)',
        transition: 'border-color 0.2s ease',
      }

  const labelStyle: React.CSSProperties = editorial
    ? {
        display: 'block',
        fontWeight: 400,
        marginBottom: '0.45rem',
        fontFamily: 'var(--mono)',
        fontSize: '0.72rem',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: 'var(--soft)',
      }
    : {
        display: 'block',
        fontWeight: 500,
        marginBottom: '0.4rem',
        fontSize: '0.9rem',
        color: 'var(--btb-dunkel)',
      }

  const errorStyle: React.CSSProperties = {
    color: editorial ? 'var(--ink)' : 'var(--btb-rot)',
    fontSize: '0.8rem',
    marginTop: '0.25rem',
  }

  if (status === 'success') {
    return (
      <div role="status" style={editorial ? {
        padding: '1.5rem 0',
        borderTop: '1px solid var(--rule)',
        display: 'flex', alignItems: 'flex-start', gap: '1rem',
        color: 'var(--ink)',
      } : {
        padding: '2rem',
        background: 'rgba(143, 169, 66, 0.1)',
        borderRadius: 12,
        border: '1.5px solid var(--btb-oliv)',
        display: 'flex', alignItems: 'flex-start', gap: '1rem',
      }}>
        <CheckCircle style={{ color: editorial ? 'var(--ink)' : 'var(--btb-oliv)', flexShrink: 0 }} size={24} />
        <div>
          <p style={{ fontWeight: 600, color: editorial ? 'var(--ink)' : 'var(--btb-dunkel)', marginBottom: 0 }}>
            {t('form.erfolg')}
          </p>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
        <div>
          <label htmlFor="name" style={labelStyle}>{t('form.name')} *</label>
          <input
            id="name"
            type="text"
            {...register('name')}
            style={inputStyle}
            maxLength={120}
            required
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? 'name-fehler' : undefined}
            autoComplete="name"
          />
          {errors.name && <p id="name-fehler" style={errorStyle}>{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="email" style={labelStyle}>{t('form.email')} *</label>
          <input
            id="email"
            type="email"
            {...register('email')}
            style={inputStyle}
            maxLength={200}
            required
            inputMode="email"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? 'email-fehler' : undefined}
            autoComplete="email"
          />
          {errors.email && <p id="email-fehler" style={errorStyle}>{errors.email.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="telefon" style={labelStyle}>{t('form.telefon')}</label>
        <input
          id="telefon"
          type="tel"
          {...register('telefon')}
          style={inputStyle}
          maxLength={40}
          autoComplete="tel"
        />
      </div>

      {!betreff && (
        <div>
          <label htmlFor="betreff" style={labelStyle}>{t('form.betreff')}</label>
          <input
            id="betreff"
            type="text"
            {...register('betreff')}
            style={inputStyle}
            maxLength={200}
          />
        </div>
      )}

      <div>
        <label htmlFor="nachricht" style={labelStyle}>{t('form.nachricht')} *</label>
        <textarea
          id="nachricht"
          rows={5}
          {...register('nachricht')}
          placeholder={placeholder}
          maxLength={5000}
          required
          aria-invalid={errors.nachricht ? true : undefined}
          aria-describedby={errors.nachricht ? 'nachricht-fehler' : undefined}
          style={{ ...inputStyle, resize: 'vertical', minHeight: 120 }}
        />
        {errors.nachricht && <p id="nachricht-fehler" style={errorStyle}>{errors.nachricht.message}</p>}
      </div>

      {/* Honeypot: für Menschen unsichtbar, Bots füllen es aus */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
        <label htmlFor="website">Website</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <p style={{ fontSize: editorial ? '0.95rem' : '0.8rem', color: editorial ? 'var(--soft)' : 'var(--btb-dunkel)', opacity: editorial ? 1 : 0.7, margin: 0, fontFamily: editorial ? 'var(--serif)' : undefined }}>
        {t.rich('form.datenschutz', {
          link: (chunks) => (
            <Link href={`/${locale}/impressum#datenschutz`} style={{ color: editorial ? 'var(--ink)' : 'var(--btb-blau)' }}>
              {chunks}
            </Link>
          ),
        })}
      </p>

      {status === 'error' && (
        <div role="alert" style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          color: 'var(--btb-rot)', fontSize: '0.9rem',
        }}>
          <AlertCircle size={18} />
          {serverFehler || t('form.fehler')}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        aria-busy={status === 'loading'}
        className={editorial ? 'ed-btn ed-btn-solid' : 'btn-primary'}
        style={{ alignSelf: 'flex-start', opacity: status === 'loading' ? 0.7 : 1 }}
      >
        {status === 'loading' ? (
          t('actions.laden')
        ) : (
          <>
            <Send size={16} />
            {t('form.senden')}
          </>
        )}
      </button>
    </form>
  )
}
