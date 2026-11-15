import Image from 'next/image';
import { ScrollReveal } from './ScrollReveal';

const logos = [
    {
        id: 1,
        src: 'moe.png',
        alt: 'moe logo',
        width: 100,
        height: 50
    },
    {
        id: 2,
        src: 'oxford.png',
        alt: 'oxford logo',
        width: 100,
        height: 100
    },
    {
        id: 3,
        src: 'cambridge.png',
        alt: 'cambridge logo',
        width: 200,
        height: 50
    },
    {
        id: 4,
        src: 'continuum.png',
        alt: 'continuum logo',
        width: 200,
        height: 50
    },
    {
        id: 5,
        src: 'cognia.jpeg',
        alt: 'cognia logo',
        width: 100,
        height: 50
    },
    {
        id: 6,
        src: 'pearson.png',
        alt: 'pearson logo',
        width: 200,
        height: 50
    }
]


{/* <footer className="site-footer">
        </footer> */}
const Footer = () => {
    return (
        <ScrollReveal style="rise">
            <footer className="site-footer">
                <div className="footer-main">
                    <a className="brand footer-brand" href="#top">
                        <Image
                            src="/KLS_Logo_Transparent.png"
                            alt=""
                            width={56}
                            height={56}
                            unoptimized />
                        <span className="brand-name">
                            KAUMEYA
                            <span>LANGUAGE SCHOOLS</span>
                        </span>
                    </a>
                    <p>A trusted educational heritage,<br />creating pathways for tomorrow.</p>
                    <div className="footer-links">
                        <a href="#about">About KLS</a>
                        <a href="#schools">Our schools</a>
                        <a href="#pathways">Curricula</a>
                        <a href="#community">Student life</a>
                        <a href="#admissions">Admissions</a>
                    </div>
                </div>
                <div className="flex justify-around items-center w-full space-x-4 mb-4">
                    {logos.map((logo) => (
                        <Image
                            key={logo.id}
                            src={`/${logo.src}`}
                            alt={logo.alt}
                            width={logo.width}
                            height={logo.height}
                        />
                    ))}
                </div>
                <div className="footer-bottom">
                    <span>© 2026 Kaumeya Language Schools</span>
                    <span>Established 1959 · Alexandria, Egypt</span>
                    <span>A member of the Edge Education Network</span>
                </div>
            </footer>
        </ScrollReveal>
    );
};

export default Footer;
