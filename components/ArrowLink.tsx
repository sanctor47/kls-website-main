import { ArrowUpRight } from 'lucide-react'

function ArrowLink({ children, href = '#' }: { children: React.ReactNode; href?: string }) {
  return <a className="arrow-link" href={href}>{children}<ArrowUpRight aria-hidden="true" size={17} /></a>
}

export default ArrowLink