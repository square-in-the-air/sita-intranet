import Link from 'next/link'

import { ArrowIcon } from '../icons'

// Mint box at the foot of the homepage linking to the full objectives
export function CompanyObjective({ label, text, href }: { label: string; text: string; href: string }) {
  return (
    <Link href={href} className="company-objective">
      <p className="company-objective__label">{label}</p>
      <h2 className="company-objective__title">{text}</h2>
      <ArrowIcon className="company-objective__arrow" />
    </Link>
  )
}
