'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, CalendarDays, MailOpen } from 'lucide-react'
import type { Experience, Host } from '@serendipity-hq/design'
import LaneBadge from './LaneBadge'
import StampMark from './StampMark'

type InvitationItem = { exp: Experience; host: Host }

function formatDateTime(dateTime: string) {
  const date = new Date(dateTime)
  const day = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
  const time = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
  return `${day} · ${time}`
}

export default function WeeklyEnvelope({ items }: { items: InvitationItem[] }) {
  const [phase, setPhase] = useState<'closed' | 'opening' | 'open'>('closed')
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (openTimer.current) clearTimeout(openTimer.current)
    }
  }, [])

  function openDispatch() {
    if (phase !== 'closed') return
    setPhase('opening')
    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 20 : 220
    openTimer.current = setTimeout(() => setPhase('open'), delay)
  }

  return (
    <article className="weekly-bundle" aria-live="polite">
      {phase !== 'open' ? (
        <button
          type="button"
          onClick={openDispatch}
          disabled={phase === 'opening'}
          className={`dispatch-cover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta ${phase === 'opening' ? 'is-opening' : ''}`}
          aria-label="Open this week's dispatch"
        >
          <span className="flex flex-wrap items-center gap-3">
            <StampMark tone="terracotta">dispatch ledger</StampMark>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#626b62]">NY · week 29 · three enclosed</span>
          </span>
          <span className="block max-w-2xl font-serif text-[clamp(2rem,5vw,3.4rem)] font-semibold leading-[0.98] text-[#293028]">
            Three ways to be out there this week.
          </span>
          <span className="flex flex-wrap gap-2" aria-hidden="true">
            {items.map(({ exp }) => <LaneBadge key={exp.id} lane={exp.lane} size="xs" />)}
          </span>
          <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#a74838]">
            <MailOpen className="h-4 w-4" /> Open the dispatch
          </span>
        </button>
      ) : (
        <div className="dispatch-opened">
          <header className="dispatch-heading">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <StampMark tone="terracotta">dispatch ledger</StampMark>
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#626b62]">NY · week 29</span>
              </div>
              <h3 className="font-serif text-2xl font-semibold leading-tight text-[#293028] md:text-3xl">Three ways to be out there this week.</h3>
            </div>
            <StampMark tone="sage" className="shrink-0">opened</StampMark>
          </header>

          <div className="dispatch-list">
            {items.map(({ exp, host }, index) => {
              const src = exp.imageUrl || `https://picsum.photos/seed/${exp.imageSeed}/600/450`
              return (
                <Link href={`/experience/${exp.id}`} className="dispatch-row group" key={exp.id}>
                  <div className="dispatch-photo">
                    <Image src={src} alt={exp.title} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.035]" sizes="(max-width: 768px) 110px, 190px" priority />
                  </div>
                  <div className="dispatch-copy">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className={`dispatch-number dispatch-number--${exp.lane}`}>{String(index + 1).padStart(2, '0')}</span>
                      <LaneBadge lane={exp.lane} size="xs" />
                    </div>
                    <h4 className="font-serif text-[1.35rem] font-semibold leading-[1.04] text-[#293028] md:text-[1.7rem]">{exp.title}</h4>
                    <p className="text-xs leading-relaxed text-[#4f5a4f]">With {host.name}</p>
                    <span className="dispatch-date">
                      <CalendarDays className="h-3.5 w-3.5" /> {formatDateTime(exp.dateTime)}
                    </span>
                  </div>
                  <div className="dispatch-meta">
                    <span className="font-serif text-xl font-semibold text-[#293028] md:text-2xl">${exp.price}</span>
                    <span className="dispatch-arrow" aria-hidden="true"><ArrowUpRight className="h-5 w-5" /></span>
                  </div>
                </Link>
              )
            })}
          </div>

          <footer className="dispatch-footer">
            <span>Selected for {items.length === 3 ? 'three different moods' : 'this week'}.</span>
            <span className="font-mono">SER · W29</span>
          </footer>
        </div>
      )}
    </article>
  )
}
