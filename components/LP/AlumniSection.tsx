'use client'

const profiles = [
  {
    name: 'Laithy Mekawy',
    title: 'Architect & Founder of Laithy + Architects',
    initials: 'LM',
    bio: 'A proud KLS alumnus, Laithy Mekawy is an Egyptian architect and the Founder and CEO of Laithy + Architects, a multidisciplinary design firm established in 2008. A graduate of the Arab Academy for Science, Technology and Maritime Transport in 2004, he has developed an extensive portfolio of architectural and interior design projects across the MENA region. His work has received notable recognition, including an award from Egypt’s National Organization for Urban Harmony for the renovation of a heritage building in Alexandria. In 2022, Laithy + Architects received the Luxury Lifestyle Award for Best Luxury Interior Design in the Single Residential Property category. Through his commitment to design excellence and innovation, Laithy continues to contribute to the region’s evolving architectural landscape.'
  },
  {
    name: 'Nadine Abdel Ghaffar',
    image: '/almuni/Nadine.jpg',
    title: 'Founder of Art D’Égypte and Culturvator',
    initials: 'NG',
    bio: 'A proud KLS alumna, Nadine Abdel Ghaffar is the founder of Art D’Égypte and Culturvator, organisations dedicated to advancing contemporary art and cultural dialogue. Through initiatives such as Forever Is Now, the landmark contemporary art exhibition staged against the backdrop of the Pyramids of Giza, she has created opportunities for Egyptian and international artists to engage with Egypt’s extraordinary cultural heritage. Her contributions to the arts have earned significant recognition, including the French government’s Chevalier de l’Ordre des Arts et des Lettres in 2021 and the Woman Entrepreneur of the Year award at the 2022 Egyptian Entrepreneurship Awards. In 2026, she received the Circular Economy Excellence Award at the Circle the Med Mediterranean Forum. Her work continues to strengthen Egypt’s position as a destination for contemporary art and cultural innovation.'
  },
  {
    name: 'Amna El Tarabolsy',
    image: '/almuni/Amna El Tarabolsy_.jpg',
    title: 'President of the Egyptian Squash Federation',
    initials: 'AT',
    bio: 'A proud KLS alumna, Amna El Tarabolsy has established herself as a distinguished figure in Egyptian squash, progressing from international competition to leadership in sports administration. During her professional playing career, she reached World No. 41 in February 2004 and was part of Egypt’s victorious team at the 2003 World Junior Squash Championships. In December 2024, she made history by becoming the first woman to serve as President of the Egyptian Squash Federation since its establishment in 1991. In July 2025, she was appointed Vice President of the African Squash Federation, marking another milestone in her contribution to the sport. Her journey reflects a sustained commitment to athletic excellence, sports governance and the advancement of Egyptian squash.'
  },
  {
    name: 'Alaa El Sheikh',
    image: '/almuni/Alaa.png',
    title: 'Comedian, Content Creator & Creative Director',
    initials: 'AS',
    bio: 'A proud KLS alumnus, Alaa El Sheikh is an Egyptian comedian, content creator and creative professional whose work spans entertainment, digital media and advertising. He gained recognition through El Mowaten El Masry, his satirical online series, before expanding into stand-up comedy and creative leadership. As Creative Director at FP7 McCann Cairo, he brings a distinctive perspective to advertising and brand storytelling. He is also the creator and host of Kefaya Ba2a, a satirical podcast exploring everyday experiences and social issues through humour and candid conversation. His multidisciplinary career demonstrates the versatility of creative thinking across entertainment and commercial communication.'
  },
  {
    name: 'Alaa-Eldin Elsadr',
    image: null,
    title: 'Communications & Public Affairs Professional',
    initials: 'AE',
    bio: 'A proud KLS alumnus, Alaa-Eldin Elsadr is a communications and public affairs professional whose experience spans media, strategic communications and international affairs. Based in Washington, D.C., he is associated with Prime Time Media LLC, an independent media production network focused on content development and storytelling. His professional experience also includes work connected to the U.S. Embassy in Baghdad, contributing to his exposure to international and cross-cultural communications. He studied Business Administration at Alexandria University, with a minor in Accounting and Economics, combining a business-oriented academic foundation with professional experience in media and communications. His career reflects the importance of adaptability and a global perspective in an increasingly interconnected communications landscape.'
  },
  {
    name: 'Aida Gabriel',
    image: '/almuni/Aida Gabriel.jpg',
    title: 'Business Leader & Founder of INTY MEEN',
    initials: 'AG',
    bio: 'A proud KLS alumna, Aida Gabriel is a business leader and entrepreneur with nearly two decades of international experience across the beauty and FMCG industries. Her career spans brand management, commercial strategy, business transformation, and leading high-performing teams in competitive markets. Building on her corporate leadership experience, Aida founded INTY MEEN, a self-leadership mentorship platform empowering women to turn ambition into action through greater self-awareness, clarity, and discipline. Passionate about women’s empowerment and purposeful leadership, Aida believes that success is not simply about knowing what you want, but developing the capabilities and structure to build the life and career you envision.'
  },
  {
    name: 'Hassan Said',
    title: 'Film Director, Producer & Screenwriter',
    initials: 'HS',
    bio: 'A proud KLS alumnus, Hassan Said is an Egyptian-born filmmaker who has built an international career as a director, producer and screenwriter. His work spans independent feature films, documentaries, music videos and commercial productions, with projects receiving recognition at international film festivals. His feature film This Is Your Song (2023) is distinguished by its ambitious 97-minute continuous shot, reflecting his interest in innovative cinematic techniques. His earlier film, Alambamento, also received awards and international distribution. His professional portfolio includes work associated with major entertainment and production companies, including Warner Bros., Universal, Paramount and NBC. Through his diverse body of work, Hassan contributes to the international film industry while bringing a distinctive creative perspective to visual storytelling.'
  },
  {
    name: 'Dr Amr Abdelbaky',
    image: '/almuni/Amr Abdelbaky.png',
    title: 'Chief of Cardiology, Sibley Memorial Hospital – Johns Hopkins Medicine',
    initials: 'AA',
    bio: 'A proud KLS alumnus, Dr Amr Abdelbaky is an accomplished cardiologist and the Chief of Cardiology at Sibley Memorial Hospital, part of Johns Hopkins Medicine in Washington, D.C. After earning his medical degree from Alexandria University Faculty of Medicine in 2008 and completing his internal medicine residency at Alexandria University, he pursued further specialist training in the United States. Board-certified in cardiovascular disease and nuclear cardiology, Dr Abdelbaky specialises in preventive cardiology, cardiac imaging and sports cardiology. His clinical leadership and specialist expertise support the delivery of advanced cardiovascular care, reflecting a commitment to medical excellence and the continued advancement of patient care.'
  },
]


import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Image from 'next/image'

export function AlumniSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const activeProfile = activeIndex === null ? null : profiles[activeIndex]

  return (
    <section className="alumni-section" id="alumni">
      <div className="section-wrap alumni-inner">
        <div className="alumni-heading">
          <div><span className="eyebrow">11. OUR ALUMNI</span><h2>Big ideas.<br /><em>Lasting impact.</em></h2></div>
          <p>Meet members of the KLS community carrying their ideas and talents into the world.</p>
        </div>

        {activeProfile && activeIndex !== null ? (
          <div className="alumni-expanded-layout">
            <article className="alumni-feature" key={activeProfile.name}>
              <div className="alumni-feature-top">
                {activeProfile.image ? (
                  <Image
                    src={activeProfile.image}
                    alt={activeProfile.name}
                    width={64}
                    height={64}
                    className="alumni-image alumni-image-large"
                  />
                ) : (
                  <span className="alumni-monogram alumni-monogram-large" aria-hidden="true">{activeProfile.initials}</span>
                )}
                <span className="alumni-number">{String(activeIndex + 1).padStart(2, '0')} / KLS ALUMNI</span>
              </div>
              <h3>{activeProfile.name}</h3>
              <p className="alumni-feature-title">{activeProfile.title}</p>
              <p className="alumni-feature-bio">{activeProfile.bio}</p>
              <button className="alumni-back" type="button" onClick={() => setActiveIndex(null)}>
                <ArrowLeft size={15} aria-hidden="true" /> Back to all alumni
              </button>
            </article>
            <div className="alumni-rail" aria-label="Choose another alum">
              {profiles.map((profile, index) => index !== activeIndex && (
                <button className="alumni-mini-card" key={profile.name} type="button" onClick={() => setActiveIndex(index)}>
                  {profile.image ? (
                    <Image
                      src={profile.image}
                      alt={profile.name}
                      width={38}
                      height={38}
                      className="alumni-image alumni-image-mini"
                    />
                  ) : (
                    <span className="alumni-monogram alumni-monogram-mini" aria-hidden="true">{profile.initials}</span>
                  )}
                  <span className="alumni-mini-copy"><span className="alumni-number">{String(index + 1).padStart(2, '0')} / KLS ALUMNI</span><strong>{profile.name}</strong><span>{profile.title}</span></span>
                  <ArrowRight className="alumni-mini-arrow" size={15} aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="alumni-grid">
            {profiles.map((profile, index) => (
              <article className="alumni-card" key={profile.name} onClick={() => setActiveIndex(index)}>
                <div className="alumni-card-top">
                  {profile.image ? (
                    <Image
                      src={profile.image}
                      alt={profile.name}
                      width={48}
                      height={48}
                      className="alumni-image alumni-image-card"
                    />
                  ) : (
                    <span className="alumni-monogram" aria-hidden="true">{profile.initials}</span>
                  )}
                  <span className="alumni-number">{String(index + 1).padStart(2, '0')} / KLS ALUMNI</span>
                </div>
                <h3>{profile.name}</h3>
                <p className="alumni-card-title">{profile.title}</p>
                <p className="alumni-card-bio">{profile.bio}</p>
                <button className="alumni-read-more" type="button" onClick={() => setActiveIndex(index)}>
                  Read more <ArrowRight size={15} aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
