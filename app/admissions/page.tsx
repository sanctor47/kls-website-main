'use client'

import AdmissionsHero from '@/components/admissions/AdmissionsHero'
import CampusSelection from '@/components/admissions/CampusSelection'
import ApplicationProcess from '@/components/admissions/ApplicationProcess'
import AdmissionsEnquiryForm from '@/components/admissions/AdmissionsEnquiryForm'
import FAQSection from '@/components/admissions/FAQSection'
import AdmissionsTeam from '@/components/admissions/AdmissionsTeam'

export default function AdmissionsPage() {
    return (
        <main className="admissions-page">
            <AdmissionsHero />
            <CampusSelection />
            <ApplicationProcess />
            <AdmissionsEnquiryForm />
            <FAQSection />
            <AdmissionsTeam />
        </main>
    );
}