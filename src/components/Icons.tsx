import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

const base = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export function SparkleIcon(props: IconProps) {
  return <svg {...base} {...props}><path d="m12 3 1.2 3.8L17 8l-3.8 1.2L12 13l-1.2-3.8L7 8l3.8-1.2L12 3Z"/><path d="m19 14 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14Z"/><path d="m5 13 .8 2.2L8 16l-2.2.8L5 19l-.8-2.2L2 16l2.2-.8L5 13Z"/></svg>
}

export function RadarIcon(props: IconProps) {
  return <svg {...base} {...props}><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 12 18 6M12 2v2M22 12h-2M12 22v-2M2 12h2"/></svg>
}

export function FlaskIcon(props: IconProps) {
  return <svg {...base} {...props}><path d="M9 3h6M10 3v6l-5 8.4A2.4 2.4 0 0 0 7.1 21h9.8a2.4 2.4 0 0 0 2.1-3.6L14 9V3"/><path d="M7.5 15h9"/><path d="m10 18 1 .5M14 16.8l1 .5"/></svg>
}

export function ShieldIcon(props: IconProps) {
  return <svg {...base} {...props}><path d="M12 3 5 6v5c0 4.8 2.8 8.2 7 10 4.2-1.8 7-5.2 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-5"/></svg>
}

export function FilmIcon(props: IconProps) {
  return <svg {...base} {...props}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9h4M17 9h4M3 15h4M17 15h4"/></svg>
}

export function ArrowIcon(props: IconProps) {
  return <svg {...base} {...props}><path d="M5 12h14M14 7l5 5-5 5"/></svg>
}

export function CheckIcon(props: IconProps) {
  return <svg {...base} {...props}><path d="m5 12 4 4L19 6"/></svg>
}

export function AlertIcon(props: IconProps) {
  return <svg {...base} {...props}><path d="M12 3 2.8 19h18.4L12 3Z"/><path d="M12 9v4M12 17h.01"/></svg>
}

export function ChevronIcon(props: IconProps) {
  return <svg {...base} {...props}><path d="m8 10 4 4 4-4"/></svg>
}

export function CopyIcon(props: IconProps) {
  return <svg {...base} {...props}><rect x="8" y="8" width="11" height="11" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>
}

export function PawMark() {
  return (
    <div className="relative h-8 w-8" aria-hidden="true">
      <span className="absolute bottom-1 left-[7px] h-[15px] w-[18px] rotate-[-2deg] rounded-[50%_50%_45%_45%] bg-white" />
      <span className="absolute left-[2px] top-[7px] h-2.5 w-2.5 -rotate-12 rounded-full bg-white" />
      <span className="absolute left-[8px] top-[1px] h-2.5 w-2.5 rounded-full bg-white" />
      <span className="absolute right-[6px] top-[2px] h-2.5 w-2.5 rounded-full bg-white" />
      <span className="absolute right-[1px] top-[9px] h-2.5 w-2.5 rotate-12 rounded-full bg-white" />
    </div>
  )
}
