import Link from 'next/link'

import { ArrowIcon } from './icons'

type Props = {
  title: string
  intro?: string
  backHref?: string
  backLabel?: string
}

// Mint title band used at the top of inner pages
export function PageHero({ title, intro, backHref = '/', backLabel = 'Back' }: Props) {
  return (
    <section className="page-hero">
      <div className="page-hero__inner container">
        <div className="page-hero__text">
          <h1 className="page-hero__title">{title}</h1>
          {intro && <p className="page-hero__intro">{intro}</p>}
        </div>
        <Link href={backHref} className="page-hero__back">
          {backLabel}
          <ArrowIcon />
        </Link>
      </div>
    </section>
  )
}
