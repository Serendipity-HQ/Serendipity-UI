import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Clock, Users, ArrowUpRight, X } from 'lucide-react'
import type { Experience, Host } from '@serendipity-hq/design'
import LaneBadge from './LaneBadge'

type Props = {
  experience: Experience
  host: Host
  variant?: 'featured' | 'grid'
  /**
   * When provided, renders a "not for me" control on the card. Used by the
   * Growth lane so the recommendation algorithm has a negative signal to
   * learn from, not just bookings. Omit to leave the card as-is.
   */
  onDismiss?: () => void
}

function formatDate(dt: string) {
  const d = new Date(dt)
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

function formatTime(dt: string) {
  const d = new Date(dt)
  return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
}

export default function ExperienceCard({ experience, host, variant = 'grid', onDismiss }: Props) {
  const spotsLeft = experience.spotsTotal - experience.spotsBooked
  const isFull = spotsLeft === 0
  const imageSrc = experience.imageUrl || `https://picsum.photos/seed/${experience.imageSeed}/600/450`

  return (
    <Link href={`/experience/${experience.id}`} className="group block">
      <article
        className={`invitation-card lane-shadow-${experience.lane} overflow-hidden card-lift ${
          variant === 'featured' ? 'flex flex-col md:flex-row' : ''
        }`}
      >
        <div
          className={`relative overflow-hidden bg-parchment ${
            variant === 'featured' ? 'md:w-1/2 aspect-[5/4] md:aspect-auto' : 'aspect-[5/4]'
          }`}
        >
          <Image
            src={imageSrc}
            alt={experience.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div
            className={`absolute inset-0 transition-colors duration-300 ${
              variant === 'featured'
                ? 'bg-black/12 group-hover:bg-black/5'
                : 'bg-black/8 group-hover:bg-black/2'
            }`}
          />
        </div>

        <div className={`p-5 flex flex-col gap-3 ${variant === 'featured' ? 'flex-1 md:p-7' : ''}`}>
          <div className="flex items-start justify-between gap-2">
            <LaneBadge lane={experience.lane} />
            <div className="flex items-center gap-1.5">
              {isFull && (
                <span className="stamp-mark stamp-ink text-[8px]">
                  Full
                </span>
              )}
              {onDismiss && (
                <button
                  type="button"
                  aria-label="Not for me"
                  title="Not for me"
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    onDismiss()
                  }}
                  className="flex items-center justify-center w-6 h-6 rounded-full bg-black/10 text-cream/90 hover:bg-black/25 transition-colors duration-200 active:scale-90"
                >
                  <X className="w-3 h-3" strokeWidth={2} />
                </button>
              )}
            </div>
          </div>

          <div>
            <h3
              className={`font-serif font-semibold text-charcoal leading-[1.08] transition-colors duration-200 group-hover:text-terracotta ${
              variant === 'featured' ? 'text-2xl md:text-3xl' : 'text-xl'
              }`}
            >
              {experience.title}
            </h3>
            <p className="text-xs text-muted mt-1 tracking-wide">A note from {host.name}</p>
          </div>

          {variant === 'featured' && (
            <p className="text-sm text-charcoal-light leading-relaxed line-clamp-2">
              {experience.description}
            </p>
          )}

          <div className="flex flex-col gap-1.5 text-xs text-muted">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3 h-3 flex-shrink-0" strokeWidth={1.5} />
              <span>{formatDate(experience.dateTime)} · {formatTime(experience.dateTime)}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3 h-3 flex-shrink-0" strokeWidth={1.5} />
              <span className="truncate">{host.venue}</span>
            </div>
            {!isFull && (
              <div className="flex items-center gap-1.5">
                <Users className="w-3 h-3 flex-shrink-0" strokeWidth={1.5} />
                <span>{spotsLeft} {spotsLeft === 1 ? 'spot' : 'spots'} left</span>
              </div>
            )}
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-[#c8bca4] pt-3">
            <span className="font-serif text-2xl font-semibold text-charcoal">${experience.price}</span>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#a74838]">
              View invitation <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}
