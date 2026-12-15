import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "@/dictionaries";
import { SITE_URL, ROUTES, PHONE_NUMBER, PHONE_DISPLAY } from "@/lib/constants";
import PageShell from "@/components/PageShell";
import HeroSection from "@/components/HeroSection";
import CTASection from "@/components/CTASection";
import FAQAccordion from "@/components/FAQAccordion";
import NearbyAreas from "@/components/NearbyAreas";
import JsonLd from "@/components/JsonLd";
import { cityLegalServiceSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { IMAGES } from "@/lib/images";
import CityLawsuitSection from "@/components/CityLawsuitSection";

const EAST_TEXAS_TITLE = "East Texas Truck Accident Lawyer | Crockett, Lufkin, Nacogdoches";
const EAST_TEXAS_DESCRIPTION =
  "Hurt by an 18-wheeler or logging truck near Crockett, Lufkin, or Nacogdoches? Houston, Angelina, and Nacogdoches County cases. Free consultation. No fee unless we win.";

export const metadata: Metadata = {
  title: { absolute: EAST_TEXAS_TITLE },
  description: EAST_TEXAS_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}${ROUTES.en.eastTexas}`,
    languages: {
      en: `${SITE_URL}${ROUTES.en.eastTexas}`,
      es: `${SITE_URL}${ROUTES.es.eastTexas}`,
      "x-default": `${SITE_URL}${ROUTES.en.eastTexas}`,
    },
  },
  openGraph: {
    title: EAST_TEXAS_TITLE,
    description: EAST_TEXAS_DESCRIPTION,
    url: `${SITE_URL}${ROUTES.en.eastTexas}`,
  },
};

export default function EastTexasPage() {
  const dict = getDictionary("en");
  const d = dict.cityPages.eastTexas;
  const cp = dict.cityPages;
  const routes = ROUTES.en;

  return (
    <PageShell dict={dict} locale="en">
      <JsonLd data={cityLegalServiceSchema("Lufkin", "TX", "en", routes.eastTexas)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Areas We Serve", url: "/areas-we-serve" }, { name: "East Texas", url: routes.eastTexas }])} />
      <JsonLd data={faqSchema(d.faq)} />
      <HeroSection dict={dict} locale="en" headline={d.heroHeadline} subhead={d.heroSubhead} />

      <section className="border-y border-gray-200 bg-brand-cream py-4">
        <div className="mx-auto max-w-3xl px-4 text-center text-base font-semibold text-brand-navy">
          Serving Crockett, Lufkin, Nacogdoches, and East Texas near US-59 and I-69. Call now:{" "}
          <a href={`tel:+1${PHONE_NUMBER}`} className="underline hover:text-brand-red">{PHONE_DISPLAY}</a>
        </div>
      </section>

      {/* City Photo */}
      <section className="py-12">
        <div className="mx-auto max-w-3xl px-4 flex justify-center">
          <Image src={IMAGES.cities.eastTexas} alt="East Texas" width={800} height={450} className="rounded-xl" />
        </div>
      </section>

      {/* Localized Content */}
      <section className="pb-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold text-brand-navy">{d.localTitle}</h2>
          <p className="mt-6 text-lg leading-relaxed text-gray-600">{d.localContent}</p>
          {d.localDetails.map((para) => (
            <p key={para} className="mt-4 text-lg leading-relaxed text-gray-600">{para}</p>
          ))}
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            Crashes in the Houston metro area are covered on our{" "}
            <Link href={routes.houston} className="font-semibold text-brand-navy underline hover:text-brand-red">
              Houston truck accident lawyer
            </Link>{" "}
            page.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl space-y-12 px-4">
          {d.truckTypes.map((item) => (
            <div key={item.title}>
              <h2 className="text-3xl font-bold text-brand-navy">{item.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-gray-600">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Map */}
      <section className="bg-gray-50 py-12">
        <div className="mx-auto max-w-3xl px-4 flex justify-center">
          <Image src={IMAGES.maps.eastTexas} alt="East Texas truck accident map" width={800} height={450} className="rounded-xl" />
        </div>
      </section>

      <CityLawsuitSection cityKey="eastTexas" locale="en" />

      {/* Highways & Danger Zones */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-center text-3xl font-bold text-brand-navy">
            Dangerous Highways &amp; Truck Accident Hotspots
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {d.highways.map((h) => (
              <div key={h.name} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-bold text-brand-navy">{h.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{h.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <h3 className="text-xl font-bold text-brand-navy">High-Risk Locations in East Texas</h3>
            <ul className="mt-4 space-y-3">
              {d.dangerZones.map((zone) => (
                <li key={zone} className="flex items-start gap-3 text-gray-600">
                  <svg className="mt-1 h-5 w-5 shrink-0 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <span className="text-sm leading-relaxed">{zone}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-gray-50 py-16"><div className="mx-auto max-w-6xl px-4"><h2 className="text-center text-3xl font-bold text-brand-navy">{cp.servicesTitle}</h2><div className="mt-10 grid gap-6 sm:grid-cols-2">{cp.services.map((s) => (<div key={s.title} className="card-lift card-border-left rounded-lg bg-white p-6 shadow-md"><h3 className="text-lg font-bold text-brand-navy">{s.title}</h3><p className="mt-2 text-gray-600">{s.desc}</p></div>))}</div></div></section>
      <CTASection dict={dict} locale="en" variant="dark" />
      <section className="py-16"><div className="mx-auto max-w-6xl px-4"><h2 className="text-center text-3xl font-bold text-brand-navy">{cp.whyUsTitle}</h2><div className="mt-10 grid gap-6 sm:grid-cols-2">{cp.whyUsItems.map((item) => (<div key={item.title} className="card-lift rounded-xl bg-white p-6 shadow-md"><h3 className="text-lg font-bold text-brand-navy">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-gray-600">{item.desc}</p></div>))}</div></div></section>
      <section className="bg-gray-50 py-16"><div className="mx-auto max-w-3xl px-4"><h2 className="text-center text-3xl font-bold text-brand-navy">Truck Accident FAQ: East Texas</h2><div className="mt-10"><FAQAccordion items={d.faq} /></div></div></section>
      <section className="py-8">
        <div className="mx-auto max-w-3xl px-4">
          <p className="text-lg leading-relaxed text-gray-600">
            Was your crash somewhere else in Texas? See our <Link href={routes.truckAccident} className="font-semibold text-brand-red underline">Texas truck accident lawyers</Link>.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            Versión en español:{" "}
            <Link href={ROUTES.es.eastTexas} className="font-semibold text-brand-navy underline hover:text-brand-red">Abogado de accidentes de camión en Crockett, Lufkin y Nacogdoches</Link>
          </p>
        </div>
      </section>
      <NearbyAreas currentCity="eastTexas" locale="en" />
      <section className="bg-brand-cream py-16"><div className="mx-auto max-w-3xl px-4 text-center"><h2 className="text-3xl font-bold text-brand-navy">{cp.finalCtaHeading}</h2><p className="mt-4 text-lg text-gray-600">{cp.finalCtaSubhead}</p><div className="mt-8"><a href={`tel:+1${PHONE_NUMBER}`} className="btn-lift btn-glow-coral inline-flex items-center gap-3 rounded-xl bg-brand-red px-10 py-4 text-lg font-bold text-white shadow-lg transition-colors hover:bg-brand-red-light"><svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg><span className="lg:hidden">Call Now — Free Consultation</span><span className="hidden lg:inline">Call Now: {PHONE_DISPLAY}</span></a></div><p className="mt-4 text-sm text-gray-500">{dict.cta.microcopy}</p></div></section>
    </PageShell>
  );
}
