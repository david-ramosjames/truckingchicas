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
  title: { absolute: "FedEx, UPS & Amazon Truck Accident Lawyer | Texas" },
  description: "Injured by a FedEx, UPS, or Amazon delivery truck in Texas? We handle contractor and carrier cases. Free consultation. No fee unless we win.",
  alternates: {
    canonical: `${SITE_URL}/fedex-ups-truck-accident-lawyer`,
    languages: {
      en: `${SITE_URL}/fedex-ups-truck-accident-lawyer`,
      es: `${SITE_URL}/es/abogado-accidentes-camion-reparto`,
      "x-default": `${SITE_URL}/fedex-ups-truck-accident-lawyer`,
    },
  },
};

export default function DeliveryTruckPage() {
  const dict = getDictionary("en");
  const d = dict.deliveryTruck;
  const routes = ROUTES.en;

  return (
    <PageShell dict={dict} locale="en">
      <JsonLd data={localBusinessSchema("en")} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "/" }, { name: d.title, url: "/fedex-ups-truck-accident-lawyer" }])} />
      <JsonLd data={faqSchema(d.faq)} />

      <HeroSection dict={dict} locale="en" headline={d.heroHeadline} subhead={d.heroSubhead} />

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold text-brand-navy">{d.introTitle}</h2>
          <div className="mt-6 overflow-hidden rounded-xl">
            <Image
              src={IMAGES.trucks.fedex}
              alt="FedEx delivery truck"
              width={800}
              height={450}
              className="h-auto w-full rounded-xl"
              sizes="(max-width: 768px) 100vw, 800px"
              priority
            />
          </div>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">{d.introDesc}</p>
        </div>
      </section>
      <PracticeExpandSections
        details={d.details}
        sections={d.sections}
      />


      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold text-brand-navy">{d.causesTitle}</h2>
          <ul className="mt-6 space-y-3">
            {d.causes.map((cause) => (
              <li key={cause} className="flex items-start gap-3">
                <svg className="mt-1 h-5 w-5 shrink-0 text-brand-red" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 10-2 0 1 1 0 002 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">{cause}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection dict={dict} locale="en" variant="dark" />

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-3xl font-bold text-brand-navy">{d.liabilityTitle}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {d.liabilityItems.map((item) => (
              <div key={item.title} className="card-lift card-border-top rounded-lg bg-white p-6 shadow-md">
                <h3 className="text-lg font-bold text-brand-navy">{item.title}</h3>
                <p className="mt-2 text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold text-brand-navy">{d.injuriesTitle}</h2>
          <ul className="mt-6 space-y-3">
            {d.injuries.map((injury) => (
              <li key={injury} className="flex items-start gap-3">
                <svg className="mt-1 h-5 w-5 shrink-0 text-brand-red" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 10-2 0 1 1 0 002 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">{injury}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold text-brand-navy">Arlington UPS and FedEx Delivery Accidents</h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            Searches for an Arlington UPS delivery accident lawyer often reach this statewide page. The crashes happen on local routes: package trucks leave warehouses along I-20 and SH-360, then stop through Arlington neighborhoods and the entertainment district. Those are Tarrant County cases. They are covered on our{" "}
            <Link href={routes.arlington} className="font-semibold text-brand-navy underline hover:text-brand-red">
              Arlington 18-wheeler and truck accident lawyer
            </Link>{" "}
            page, including UPS, FedEx, and garbage truck crashes.
          </p>
        </div>
      </section>

      <section className="bg-gray-50 py-10">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-xl font-bold text-brand-navy">Related Pages</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <HelpArticleLinks locale="en" className="text-brand-red underline hover:text-brand-red-dark" />
            <Link href={routes.truckAccident} className="text-brand-red underline hover:text-brand-red-dark">Truck Accident Lawyer</Link>
            <Link href={routes.eighteenWheeler} className="text-brand-red underline hover:text-brand-red-dark">18-Wheeler Accident Lawyer</Link>
            <Link href={routes.faq} className="text-brand-red underline hover:text-brand-red-dark">FAQ</Link>
            <Link href={routes.sanAntonio} className="text-brand-red underline hover:text-brand-red-dark">San Antonio 18-wheeler accident lawyer</Link>
            <Link href={routes.arlington} className="text-brand-red underline hover:text-brand-red-dark">Arlington 18-wheeler and truck accident lawyer</Link>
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
          <h2 className="text-2xl font-bold text-brand-navy">Where these crashes happen</h2>
          <p className="mt-4 text-gray-600">Delivery truck crashes happen on neighborhood streets and near the warehouses that feed them. These city pages cover the local roads and courts:</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href={routes.arlington} className="text-brand-red underline hover:text-brand-red-dark">Arlington UPS and FedEx accident lawyer</Link>
            <Link href={routes.elPaso} className="text-brand-red underline hover:text-brand-red-dark">El Paso delivery truck accident lawyer</Link>
            <Link href={routes.dallas} className="text-brand-red underline hover:text-brand-red-dark">Dallas delivery truck accident lawyer</Link>
            <Link href={routes.sanAntonio} className="text-brand-red underline hover:text-brand-red-dark">San Antonio delivery truck accident lawyer</Link>
          </div>
        </div>
      </section>

<CTASection dict={dict} locale="en" />
    </PageShell>
  );
}
