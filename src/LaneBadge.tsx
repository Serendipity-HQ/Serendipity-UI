import { LANE_LABELS } from '@serendipity-hq/design'
import type { Lane } from '@serendipity-hq/design'

const COLORS: Record<Lane, string> = {
  passion: 'bg-[#fae2d7] text-[#a74838] border-[#b66a58]',
  growth:  'bg-[#e0ead8] text-[#466c42] border-[#6f916a]',
  surprise:'bg-[#ebe5f4] text-[#5f528e] border-[#7e70a6]',
}

export default function LaneBadge({ lane, size = 'sm' }: { lane: Lane; size?: 'sm' | 'xs' }) {
  return (
    <span
      className={`lane-stamp inline-flex items-center font-semibold tracking-widest uppercase ${COLORS[lane]} ${
        size === 'xs' ? 'text-[8px] px-2 py-0.5' : 'text-[9px] px-2.5 py-1'
      }`}
    >
      {LANE_LABELS[lane]}
    </span>
  )
}
