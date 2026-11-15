import CommunitySection from '@/components/LP/CommunitySection'
import AdmissionsSection from '@/components/LP/AdmissionsSection'
import Hero from '@/components/LP/Hero'
import StatsStrip from '@/components/LP/StatsStrip'
import IntroSection from '@/components/LP/IntroSection'
import SchoolsSection from '@/components/LP/SchoolsSection'
import Pathways from '@/components/LP/Pathways'
import WhySection from '@/components/LP/WhySection'
import { AlumniSection } from '@/components/LP/AlumniSection'
import NewsAndEventsSection from '@/components/LP/NewsAndEventsSection'
import MissionAndVisionSection from '@/components/LP/MissionAndVisionSection'
import EducationalPhilosophySection from '@/components/LP/EducationalPhilosophySection'




export default function HomePage() {
  return (
    <main>
      {/* 1. Hero Section */}
      <Hero />
      {/* 2. KLS AT A GLANCE */}
      <StatsStrip />
      {/* 3. INTRODUCTION TO KLS */}
      <IntroSection />
      {/* 4. OUR SCHOOLS */}
      <SchoolsSection />
      {/* 5. OUR EDUCATIONAL PATHWAYS */}
      <Pathways />
      {/* 6. WHY KLS? */}
      <WhySection />
      {/* 7. OUR EDUCATIONAL PHILOSOPHY */}
      <EducationalPhilosophySection />
      {/* 8. OUR MISSION & VISION */}
      <MissionAndVisionSection />
      {/* 9. STUDENT LIFE */}
      <CommunitySection />
      {/* 10. OUR ALUMNI */}
      <AlumniSection />
      {/* 11. UNIVERSITY ACCEPTANCES */}
      {/* 12. LATEST NEWS & EVENTS */}
      <NewsAndEventsSection />
      {/* 13. ADMISSIONS SECTION */}
      <AdmissionsSection />
    </main>
  )
}
