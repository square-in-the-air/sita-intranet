import { ArrowIcon } from '../icons'

// Editors sometimes paste "forms.example.com/x" without the https://, which browsers treat as a relative path
const normalise = (href: string) => {
  const value = href.trim()
  if (/^(https?:\/\/|mailto:|tel:|\/|#)/i.test(value)) return value
  return /^[\w-]+(\.[\w-]+)+(\/|$)/.test(value) ? `https://${value}` : value
}
const isExternal = (href: string) => /^https?:\/\//.test(href)

// Yellow call-out under What's On (anonymous feedback form, report an IT problem)
export function FeedbackLink({
  href,
  title,
  text,
  variant,
}: {
  // Without a link it shows as a plain notice
  href?: string | null
  title: string
  text: string
  variant?: 'orange' | 'mint' | 'cream'
}) {
  const colour = variant ? ` feedback-link--${variant}` : ''

  if (!href) {
    return (
      <div className={`feedback-link feedback-link--static${colour}`}>
        <span className="feedback-link__title">{title}</span>
        <span className="feedback-link__text">{text}</span>
      </div>
    )
  }

  href = normalise(href)
  return (
    <a
      href={href}
      className={`feedback-link${colour}`}
      {...(isExternal(href) ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      <span className="feedback-link__title">{title}</span>
      <ArrowIcon className="feedback-link__arrow" />
      <span className="feedback-link__text">{text}</span>
    </a>
  )
}
