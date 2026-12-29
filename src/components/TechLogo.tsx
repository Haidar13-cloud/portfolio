import type { SVGProps } from 'react'

interface TechLogoProps extends SVGProps<SVGSVGElement> {
  name: string
}

export function TechLogo({ name, className = 'size-4', ...props }: TechLogoProps) {
  const key = name.toLowerCase().trim()

  switch (key) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" {...props}>
          <path
            fill="#387eb8"
            d="M11.91 2c-5.18 0-4.86 2.25-4.86 2.25l.01 2.33h4.94v.7H5.06S2 6.92 2 12.14c0 5.21 2.68 5.05 2.68 5.05h1.6v-2.27s-.09-2.68 2.63-2.68h4.52s2.55.04 2.55-2.48V4.48S16.5 2 11.91 2Zm-2.64 1.48a.82.82 0 1 1 0 1.64.82.82 0 0 1 0-1.64Z"
          />
          <path
            fill="#ffe052"
            d="M12.09 22c5.18 0 4.86-2.25 4.86-2.25l-.01-2.33h-4.94v-.7h6.93s3.06.36 3.06-4.86c0-5.21-2.68-5.05-2.68-5.05h-1.6v2.27s.09 2.68-2.63 2.68h-4.52s-2.55-.04-2.55 2.48v5.28S7.5 22 12.09 22Zm2.64-1.48a.82.82 0 1 1 0-1.64.82.82 0 0 1 0 1.64Z"
          />
        </svg>
      )

    case 'java':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" {...props}>
          <path
            d="M8.8 19.3c1.7.3 3.5.3 5.3 0 .5-.1 1.1-.3 1.6-.5.4-.2.8.2.6.6-.7 1.4-3.2 2-5.4 1.8-2.1-.2-3.8-1-3.3-1.6.4-.6.7-.4 1.2-.3Z"
            fill="#5382a1"
          />
          <path
            d="M7.4 16.5c1.8.4 4.3.5 6.6 0 .8-.2 1.9-.6 2.3-.9.3-.3.8 0 .6.4-.8 1.4-3.5 2.1-6.4 2-2.7-.1-4.7-1-4.2-1.6.4-.4.5.1 1.1.1Z"
            fill="#5382a1"
          />
          <path
            d="M12.7 13.8c1.3.8 2.8 1.6 2.4 2.6-.4.9-1.8 1.3-3.2 1.4-1.7.1-3.2-.3-4-.7-.4-.2-.2-.6.2-.6 1.4.1 3.4.4 4.8-.3 1.1-.5 1.4-1.1.9-1.8-.4-.6-.8-.7-1.1-.6Z"
            fill="#5382a1"
          />
          <path
            d="M16.9 14.2c.4-.7.6-1.5.6-2.4 0-.4-.4-.6-.6-.2-.4.7-.9 1.4-1.4 1.9-.3.3-.2.7.2.8.4.1.9-.1 1.2-.1Z"
            fill="#e76f00"
          />
          <path
            d="M10.8 10.6c.4-.6.9-1.2 1.4-1.8.5-.6 1.1-1.2 1.5-1.9.8-1.5.7-3.1-.2-4.4-.2-.3-.6-.1-.5.3.3 1.3.1 2.5-.7 3.6-.5.7-1.1 1.3-1.6 2-.4.5-.7 1.1-.8 1.8-.1.4.6.7.9.4Z"
            fill="#e76f00"
          />
          <path
            d="M14.6 10.3c.7-.7 1.2-1.5 1.5-2.5.3-1.1 0-2.3-.8-3.1-.3-.3-.6 0-.5.4.4 1 .2 1.9-.3 2.7-.4.6-.9 1.2-1.4 1.8-.3.4.1.9.5.7.4-.1.8-.6 1.1-1Z"
            fill="#e76f00"
          />
        </svg>
      )

    case 'c/c++':
    case 'c++':
    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" {...props}>
          <path
            d="M12 2.5 20.22 7.25v9.5L12 21.5l-8.22-4.75v-9.5L12 2.5Z"
            fill="#00599c"
          />
          <path
            d="M12 4.23 18.72 8.1v7.8L12 19.77l-6.72-3.87V8.1L12 4.23Z"
            fill="#004482"
          />
          <path
            d="M11.5 8.5c-2 0-3.5 1.5-3.5 3.5s1.5 3.5 3.5 3.5c1.2 0 2.2-.6 2.8-1.5l-1.3-.8c-.3.5-.8.8-1.5.8-1.1 0-1.9-.8-1.9-2s.8-2 1.9-2c.7 0 1.2.3 1.5.8l1.3-.8c-.6-.9-1.6-1.5-2.8-1.5Z"
            fill="#ffffff"
          />
          <path
            d="M14.8 11.2h.8v-.8h.8v.8h.8v.8h-.8v.8h-.8V12h-.8v-.8Zm3 0h.8v-.8h.8v.8h.8v.8h-.8v.8h-.8V12h-.8v-.8Z"
            fill="#659ad2"
          />
        </svg>
      )

    case 'matlab':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" {...props}>
          <path
            d="M2.5 17.5c3.5 2 6.5-1.5 9.5-8 1.8 4 4.5 12 7.5 8 1.8-2.5 2-8 2-8s-1.8 1.5-3.5 2.5c-2.5 1.5-4.5-3-7-7-1.8-3-3.5 1.5-4.5 4.5-1 3-2.5 6-4 8Z"
            fill="#e1441e"
          />
          <path
            d="M12 9.5c-2.5 6.5-5.5 10-9.5 8 1.5-2 3-5 4-8 1-3 2.7-7.5 4.5-4.5 2.5 4 4.5 8.5 7 7 1.7-1 3.5-2.5 3.5-2.5s-.2 5.5-2 8c-3 4-5.7-4-7.5-8Z"
            fill="#b52c10"
            opacity=".5"
          />
        </svg>
      )

    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" {...props}>
          <path
            d="M18.8 8.4c-.6-.8-1.4-1.3-2.2-1.7-.8-.4-1.7-.6-2.6-.7-.9 0-1.8.1-2.7.4-.9.3-1.6.7-2.3 1.3-.7.6-1.3 1.3-1.7 2.1-.4.8-.6 1.7-.6 2.6 0 .5.1.9.2 1.4.1.4.3.9.5 1.3.1.2.2.4.4.5.2.2.5.3.7.3.3 0 .6-.1.8-.4.2-.2.3-.5.3-.8 0-.4-.1-.8-.2-1.2 0-.2-.1-.5-.1-.7 0-.7.2-1.4.5-2 .3-.6.7-1.2 1.3-1.6.5-.5 1.2-.8 1.8-1 .7-.2 1.4-.3 2.1-.2.7.1 1.4.3 2 .7.6.4 1.1.9 1.4 1.5.3.6.4 1.3.3 2-.1.7-.4 1.4-.8 1.9-.4.5-.9 1-1.5 1.3-.6.3-1.2.5-1.9.5-.5 0-1-.1-1.5-.2-.5-.1-.9-.4-1.3-.7-.2-.2-.5-.3-.8-.3-.3 0-.5.1-.7.3-.2.2-.3.5-.2.8.1.3.3.6.5.8.5.5 1.2.8 1.8 1 .7.2 1.4.3 2.1.2 1-.1 1.9-.4 2.7-.9.8-.5 1.6-1.1 2.1-1.9.6-.8 1-1.7 1.1-2.7.1-1-.1-2.1-.7-3Z"
            fill="#00758f"
          />
          <path
            d="M6.2 14.8c-.4.8-.9 1.6-1.5 2.2-.4.4-.9.7-1.4.8-.3.1-.7 0-.9-.2-.3-.2-.4-.6-.4-.9 0-.4.1-.7.3-1 .4-.7.9-1.3 1.4-1.9.5-.6 1.1-1.1 1.7-1.5.3-.2.7-.1.9.1.2.3.2.7 0 .9-.3.5-.7 1-1.1 1.5Z"
            fill="#f29111"
          />
        </svg>
      )

    case 'arduino':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" {...props}>
          <path
            d="M17.2 6.8c-2.4 0-4.4 1.6-5.2 3.8-.8-2.2-2.8-3.8-5.2-3.8C3.6 6.8 1 9.4 1 12.6s2.6 5.8 5.8 5.8c2.4 0 4.4-1.6 5.2-3.8.8 2.2 2.8 3.8 5.2 3.8 3.2 0 5.8-2.6 5.8-5.8s-2.6-5.8-5.8-5.8ZM6.8 16.5c-2.2 0-3.9-1.7-3.9-3.9s1.7-3.9 3.9-3.9c1.9 0 3.5 1.3 3.8 3.1-.1.3-.2.5-.2.8s.1.5.2.8c-.3 1.8-1.9 3.1-3.8 3.1Zm10.4 0c-1.9 0-3.5-1.3-3.8-3.1.1-.3.2-.5.2-.8s-.1-.5-.2-.8c.3-1.8 1.9-3.1 3.8-3.1 2.2 0 3.9 1.7 3.9 3.9s-1.7 3.9-3.9 3.9Z"
            fill="#00979d"
          />
          <path d="M5.2 12.1h3.2v.9H5.2zm10.4-.9v1h-1v.8h1v1h.9v-1h1v-.8h-1v-1z" fill="#ffffff" />
        </svg>
      )

    case 'esp32':
    case 'espressif':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" {...props}>
          <rect x="4.5" y="4.5" width="15" height="15" rx="2" fill="#1f1f1f" stroke="#e7352c" strokeWidth="1.5" />
          <path d="M7 2.5v2M12 2.5v2M17 2.5v2M7 19.5v2M12 19.5v2M17 19.5v2M2.5 7h2M2.5 12h2M2.5 17h2M19.5 7h2M19.5 12h2M19.5 17h2" stroke="#e7352c" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M8 8.5h4v1.5H9.5v1.2H12v1.5H8zm5.5 0h2.5c.8 0 1.2.4 1.2 1.1 0 .5-.3.8-.7 1 .5.1.8.5.8 1.1 0 .8-.5 1-1.3 1h-2.5zm1.3 1.1v.9h1.1c.3 0 .4-.1.4-.4s-.1-.5-.4-.5zm0 1.7v1h1.2c.3 0 .5-.2.5-.5s-.2-.5-.5-.5z" fill="#e7352c" />
        </svg>
      )

    case 'proteus':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" {...props}>
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#0084c8" />
          <path
            d="M7.5 7h5c2.2 0 4 1.6 4 3.7 0 2.2-1.8 3.8-4 3.8H10v3H7.5V7Zm2.5 2v3.5h2.5c1 0 1.8-.8 1.8-1.8s-.8-1.7-1.8-1.7H10Z"
            fill="#ffffff"
          />
          <circle cx="17.5" cy="16.5" r="1.8" fill="#ffd200" />
          <path d="M14 16.5h1.7" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )

    case 'plc cx-programmer':
    case 'cx-programmer':
    case 'plc':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" {...props}>
          <rect x="2.5" y="3" width="19" height="18" rx="3" fill="#005aab" />
          <path d="M6 7v10M18 7v10" stroke="#93c5fd" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M6 10h3.5M14.5 10H18M9.5 8.2v3.6M14.5 8.2v3.6" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M6 15h4M14 15h4" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="15" r="2" stroke="#fbbf24" strokeWidth="1.5" />
        </svg>
      )

    case 'autocad':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" {...props}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#c8102e" />
          <path d="M12 5.5 6.8 18.5h2.7l1.1-2.8h2.8l1.1 2.8h2.7L12 5.5Zm-.8 8.2.8-2.4.8 2.4h-1.6Z" fill="#ffffff" />
        </svg>
      )

    case 'fusion 360':
    case 'autodesk fusion':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" {...props}>
          <path
            d="m12 2.5 7.5 4.3v8.7L12 19.8 4.5 15.5V6.8L12 2.5Z"
            fill="#ff6700"
          />
          <path
            d="m12 2.5 7.5 4.3-7.5 4.3-7.5-4.3L12 2.5Z"
            fill="#ff8533"
          />
          <path
            d="m12 11.1 7.5-4.3v8.7L12 19.8v-8.7Z"
            fill="#d95300"
          />
          <path
            d="M8.5 8.5h6v1.8h-4.2v2h3.5v1.7h-3.5v3.2H8.5V8.5Z"
            fill="#ffffff"
          />
        </svg>
      )

    case 'figma':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" {...props}>
          <path d="M8 2h4v5H8a2.5 2.5 0 1 1 0-5Z" fill="#f24e1e" />
          <path d="M12 2h4a2.5 2.5 0 0 1 0 5h-4V2Z" fill="#ff7262" />
          <path d="M8 7h4v5H8a2.5 2.5 0 1 1 0-5Z" fill="#a259ff" />
          <path d="M12 7h4a2.5 2.5 0 1 1 0 5h-4V7Z" fill="#1abcfe" />
          <path d="M8 12h4v2.5a2.5 2.5 0 1 1-5 0A2.5 2.5 0 0 1 8 12Z" fill="#0acf83" />
        </svg>
      )

    case 'canva':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" {...props}>
          <circle cx="12" cy="12" r="10" fill="url(#canva-grad)" />
          <path
            d="M14.5 9.2c-.4-.7-1.1-1.2-2.1-1.2-1.9 0-3.4 1.8-3.4 4.3 0 2.2 1.2 3.7 3.1 3.7 1.3 0 2.2-.6 2.8-1.5.3-.4.1-.7-.3-.6-.5.1-.9.2-1.4.2-1.3 0-2-.9-2.1-2.4h4.5c.3 0 .5-.2.5-.5 0-.8-.1-1.5-.6-2Zm-3.3 1.8c.1-1 .7-1.6 1.4-1.6.7 0 1.2.5 1.2 1.6h-2.6Z"
            fill="#ffffff"
          />
          <defs>
            <linearGradient id="canva-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop stopColor="#00c4cc" />
              <stop offset="1" stopColor="#7d2ae8" />
            </linearGradient>
          </defs>
        </svg>
      )

    case 'visual studio code':
    case 'vscode':
    case 'vs code':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" {...props}>
          <path
            d="m17.5 2.5 4 1.9v15.2l-4 1.9-9.8-7.5L4 16.8l-2-1.1V8.3l2-1.1 3.7 2.8 9.8-7.5Z"
            fill="#007acc"
          />
          <path
            d="m17.5 2.5-9.8 7.5L4 7.2l-2 1.1v7.4l2 1.1 3.7-2.8 9.8 7.5V2.5Z"
            fill="#1f9cf0"
            opacity=".7"
          />
          <path
            d="m17.5 6.5-6.2 5.5 6.2 5.5V6.5Z"
            fill="#ffffff"
            opacity=".8"
          />
        </svg>
      )

    case 'microsoft office':
    case 'office':
    case 'ms office':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" {...props}>
          <rect x="2.5" y="2.5" width="9" height="9" rx="1.5" fill="#f25022" />
          <rect x="12.5" y="2.5" width="9" height="9" rx="1.5" fill="#7fba00" />
          <rect x="2.5" y="12.5" width="9" height="9" rx="1.5" fill="#00a4ef" />
          <rect x="12.5" y="12.5" width="9" height="9" rx="1.5" fill="#ffb900" />
        </svg>
      )

    default:
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="m9 8 3 3-3 3M15 16h-3" />
        </svg>
      )
  }
}
