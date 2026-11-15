import Image from 'next/image'
import { ArrowUpRight, Menu } from 'lucide-react'
import Link from 'next/link'

const Header = () => {
    return (
        <header className="site-header">
            <a className="brand" href="#top" aria-label="Kaumeya Language Schools home">
                <Image
                    src="/KLS_Logo_Transparent.png"
                    alt="Kaumeya Language Schools, established 1959"
                    width={68}
                    height={68}
                    unoptimized
                />
                <span className="brand-name">
                    KAUMEYA<span>LANGUAGE SCHOOLS</span>
                </span>
            </a>
            <nav className="desktop-nav" aria-label="Main navigation">
                <a href="#about">About KLS</a>
                <a href="#schools">Our schools</a>
                <a href="#pathways">Curricula</a>
                <a href="#community">Community</a>
            </nav>
            <Link className="header-cta" href="admissions">Admissions <ArrowUpRight size={15} /></Link>
            <Link className="mobile-menu" href="schools" aria-label="Skip to schools"><Menu size={22} /></Link>
        </header>
    )
}

export default Header