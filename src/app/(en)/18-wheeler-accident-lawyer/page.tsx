import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HelpArticleLinks from "@/components/HelpArticleLinks";
import { getDictionary } from "@/dictionaries";
import { SITE_URL, ROUTES } from "@/lib/constants";
import PageShell from "@/components/PageShell";
import HeroSection from "@/components/HeroSection";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { localBusinessSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { IMAGES } from "@/lib/images";
import PracticeExpandSections from "@/components/PracticeExpandSections";
import FAQAccordion from "@/components/FAQAccordion";

export const metadata: Metadata = {
  title: "18-Wheeler Accident Lawyer in Texas",
  description: "Hurt in an 18-wheeler crash in Texas? Our law firm handles commercial truck cases on I-35, I-10, I-45, and I-20. Free consultation. No fee unless we win.",
  alternates: {
    canonical: `${SITE_URL}/18-wheeler-accident-lawyer`,
    languages: {
      en: `${SITE_URL}/18-wheeler-accident-lawyer`,
      es: `${SITE_URL}/es/abogado-accidentes-18-ruedas`,
      "x-default": `${SITE_URL}/18-wheeler-accident-lawyer`,
    },
  },
  openGraph: {
    title: "18-Wheeler Accident Lawyer in Texas",
    description:
      "Hurt in an 18-wheeler crash in Texas? Our law firm has a special focus on commercial truck accident cases.",
    url: `${SITE_URL}/18-wheeler-accident-lawyer`,
  },
};

export default function EighteenWheelerPage() {
  const dict = getDictionary("en");
  const d = dict.eighteenWheeler;
  const routes = ROUTES.en;

  return (
    <PageShell dict={dict} locale="en">
      <JsonLd data={localBusinessSchema("en")} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: d.title, url: "/18-wheeler-accident-lawyer" },
        ])}
      />

      <HeroSection dict={dict} locale="en" headline={d.heroHeadline} subhead={d.heroSubhead} />

      {/* Commercial vehicle danger */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold text-brand-navy">{d.commercialTitle}</h2>
          <div className="mt-6 overflow-hidden rounded-xl">
            <Image
              src={IMAGES.trucks.eighteenWheeler}
              alt="18-wheeler truck on highway"
              width={800}
              height={450}
              className="h-auto w-full rounded-xl"
              sizes="(max-width: 768px) 100vw, 800px"
              priority
            />
          </div>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">{d.commercialDesc}</p>
        </div>
      </section>
      <PracticeExpandSections
        details={d.details}
        sections={d.sections}
      />


      {/* Catastrophic injuries */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold text-brand-navy">{d.injuriesTitle}</h2>
          <ul className="mt-6 space-y-3">
            {d.injuries.map((injury) => (
              <li key={injury} className="flex items-start gap-3">
                <svg className="mt-1 h-5 w-5 shrink-0 text-brand-rose" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 10-2 0 1 1 0 002 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-gray-700">{injury}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection dict={dict} locale="en" variant="dark" />

      {/* Federal regulations */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold text-brand-navy">{d.regulationsTitle}</h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">{d.regulationsDesc}</p>
        </div>
      </section>

      {/* Cross-links */}
      <section className="bg-gray-50 py-10">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-xl font-bold text-brand-navy">Related Pages</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <HelpArticleLinks locale="en" className="text-brand-rose underline hover:text-brand-rose-dark" />
            <Link href={routes.truckAccident} className="text-brand-rose underline hover:text-brand-rose-dark">
              Truck Accident Lawyer
            </Link>
            <Link href={routes.faq} className="text-brand-rose underline hover:text-brand-rose-dark">
              FAQ
            </Link>
            <Link href={routes.areas} className="text-brand-rose underline hover:text-brand-rose-dark">
              Areas We Serve
            </Link>
            <Link href={routes.sanAntonio} className="text-brand-rose underline hover:text-brand-rose-dark">
              San Antonio 18-wheeler accident lawyer
            </Link>
            <Link href={routes.dallas} className="text-brand-rose underline hover:text-brand-rose-dark">
              Dallas 18-wheeler crash lawsuit
            </Link>
          </div>
        </div>
      </section>

      
      
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-center text-3xl font-bold text-brand-navy">Practice Area FAQ</h2>
          <div className="mt-10">
            <FAQAccordion items={[...d.faq]} />
          </div>
        </div>
      </section>
<section className="py-10">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-xl font-bold text-brand-navy">Related city pages</h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            Hurt in Dallas? See our page on a{" "}
            <Link href={routes.dallas} className="font-semibold text-brand-red underline hover:text-brand-red-dark">
              Dallas 18-wheeler crash lawsuit
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href={routes.dallas} className="text-brand-red underline hover:text-brand-red-dark">Dallas 18-wheeler accident lawyer</Link>
            <Link href={routes.houston} className="text-brand-red underline hover:text-brand-red-dark">Houston 18-wheeler accident lawyer</Link>
            <Link href={routes.sanAntonio} className="text-brand-red underline hover:text-brand-red-dark">San Antonio 18-wheeler accident lawyer</Link>
            <Link href={routes.fortWorth} className="text-brand-red underline hover:text-brand-red-dark">Fort Worth 18-wheeler accident lawyer</Link>
            <Link href={routes.austin} className="text-brand-red underline hover:text-brand-red-dark">Austin 18-wheeler accident lawyer</Link>
            <Link href={routes.laredo} className="text-brand-red underline hover:text-brand-red-dark">Laredo 18-wheeler accident lawyer</Link>
          </div>
        </div>
      </section>

<CTASection dict={dict} locale="en" />
    </PageShell>
  );
}
