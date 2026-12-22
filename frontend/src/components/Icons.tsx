type IconProps = {
  className?: string
}

export function ArrowUpRight({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M4.2 11.8 11.8 4.2M6 4.2h5.8V10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ArrowDown({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M8 3.2v9.6M4.4 9.4 8 13l3.6-3.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function TelegramIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 20 20" aria-hidden="true">
      <path
        d="M17.4 3.4 2.8 9.1c-1 .4-.98 1 .18 1.34l3.74 1.17 1.44 4.42c.18.5.09.7.62.7.4 0 .58-.18.8-.4l1.8-1.75 3.74 2.76c.69.38 1.18.18 1.35-.64l2.45-11.54c.25-1.02-.39-1.48-1.08-1.16Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function MailIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 20 20" aria-hidden="true">
      <rect x="2.4" y="4.4" width="15.2" height="11.2" rx="1.4" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="m3.2 5.4 6.8 5.2 6.8-5.2" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}
