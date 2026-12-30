import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "@/dictionaries";
import {
  SITE_URL,
  ROUTES,
  PHONE_NUMBER,
  PHONE_DISPLAY,
  CITY_NAMES,
  type CityRouteKey,
} from "@/lib/constants";
import PageShell from "@/components/PageShell";
import HeroSection from "@/components/HeroSection";
import CTASection from "@/components/CTASection";
import FAQAccordion from "@/components/FAQAccordion";
import JsonLd from "@/components/JsonLd";
import { localBusinessSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Texas Truck Accident Lawyer",
  description:
    "Hurt in a Texas truck crash? We handle 18-wheeler, tanker, dump, and delivery cases statewide. Free consultation. No fee unless we win. Hablamos español.",
  alternates: {
    canonical: `${SITE_URL}/truck-accident-lawyer`,
    languages: {
      en: `${SITE_URL}/truck-accident-lawyer`,
      es: `${SITE_URL}/es/abogado-accidentes-de-camion`,
      "x-default": `${SITE_URL}/truck-accident-lawyer`,
    },
  },
  openGraph: {
    title: "Texas Truck Accident Lawyer",
    description:
      "Hurt in a Texas truck crash? Free consultation. No fee unless we win. Hablamos español.",
    url: `${SITE_URL}/truck-accident-lawyer`,
  },
};

type PracticeHref = "eighteenWheeler" | "oilfieldTanker" | "dumpTruck" | "deliveryTruck" | "boxTruck";

function CityLinks({
  cities,
  routes,
}: {
  cities: readonly CityRouteKey[];
  routes: (typeof ROUTES)["en"];
}) {
  return (
    <>
      {cities.map((key, i) => (
        <span key={key}>
          {i > 0 && " · "}
          <Link href={routes[key]} className="text-brand-red underline hover:text-brand-red-dark">
            {CITY_NAMES[key]}
          </Link>
        </span>
      ))}
    </>
  );
}

export default function TruckAccidentPage() {
  const dict = getDictionary("en");
  const d = dict.truckAccident;
  const routes = ROUTES.en;

  return (
    <PageShell dict={dict} locale="en">
      <JsonLd data={localBusinessSchema("en")} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: d.title, url: "/truck-accident-lawyer" },
        ])}
      />
      <JsonLd data={faqSchema(d.faq)} />

      <HeroSection dict={dict} locale="en" headline={d.heroHeadline} subhead={d.heroSubhead} />

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <div className="overflow-hidden rounded-xl">
            <Image
              src={IMAGES.trucks.allTrucks}
              alt="Commercial trucks on Texas highway"
              width={800}
              height={450}
              className="h-auto w-full rounded-xl"
              sizes="(max-width: 768px) 100vw, 800px"
              priority
            />
          </div>
          {d.intro.map((para) => (
            <p key={para} className="mt-4 text-lg leading-relaxed text-gray-600">
              {para}
            </p>
          ))}
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            {d.introCtaBefore}{" "}
            <a href={`tel:+1${PHONE_NUMBER}`} className="font-semibold text-brand-red underline hover:text-brand-red-dark">
              {PHONE_DISPLAY}
            </a>{" "}
            {d.introCtaOr}{" "}
            <Link href={routes.caseEstimate} className="font-semibold text-brand-red underline hover:text-brand-red-dark">
              {d.introCtaEstimate}
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold text-brand-navy">{d.whyTitle}</h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">{d.whyLead}</p>
          <div className="mt-10 space-y-10">
            {d.whyPoints.map((point) => (
              <div key={point.title}>
                <h3 className="text-xl font-bold text-brand-navy">{point.title}</h3>
                <p className="mt-3 leading-relaxed text-gray-600">{point.body}</p>
                {point.bullets.length > 0 && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-gray-700">
                    {point.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {point.after ? (
                  <p className="mt-3 leading-relaxed text-gray-600">{point.after}</p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold text-brand-navy">{d.liabilityTitle}</h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">{d.liabilityLead}</p>
          <ul className="mt-6 space-y-3">
            {d.liabilityItems.map((item) => (
              <li key={item.title} className="leading-relaxed text-gray-700">
                <span className="font-semibold text-brand-navy">{item.title}</span>, {item.desc}
              </li>
            ))}
          </ul>
          <p className="mt-6 leading-relaxed text-gray-600">
            {d.liabilityHelpBefore}{" "}
            <Link href={routes.helpSueTruckingCompany} className="text-brand-red underline hover:text-brand-red-dark">
              {d.liabilityHelpSueCompany}
            </Link>{" "}
            {d.liabilityHelpAnd}{" "}
            <Link href={routes.helpCanISue} className="text-brand-red underline hover:text-brand-red-dark">
              {d.liabilityHelpSueDriver}
            </Link>
            .
          </p>
        </div>
      </section>

      <CTASection dict={dict} locale="en" variant="dark" />

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold text-brand-navy">{d.typesTitle}</h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">{d.typesLead}</p>
          <ul className="mt-6 space-y-5">
            {d.types.map((item) => (
              <li key={item.title} className="leading-relaxed text-gray-700">
                <Link
                  href={routes[item.href as PracticeHref]}
                  className="font-semibold text-brand-red underline hover:text-brand-red-dark"
                >
                  {item.title}
                </Link>
                . {item.desc}
              </li>
            ))}
          </ul>
          <p className="mt-6 leading-relaxed text-gray-600">{d.typesAlso}</p>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-3xl font-bold text-brand-navy">{d.corridorsTitle}</h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">{d.corridorsLead}</p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-gray-300">
                  <th className="py-3 pr-4 font-bold text-brand-navy">{d.corridorsHeaders.corridor}</th>
                  <th className="py-3 pr-4 font-bold text-brand-navy">{d.corridorsHeaders.where}</th>
                  <th className="py-3 font-bold text-brand-navy">{d.corridorsHeaders.pages}</th>
                </tr>
              </thead>
              <tbody>
                {d.corridors.map((row) => (
                  <tr key={row.name} className="border-b border-gray-200 align-top">
                    <td className="py-3 pr-4 font-semibold text-brand-navy">{row.name}</td>
                    <td className="py-3 pr-4 text-gray-700">{row.where}</td>
                    <td className="py-3 text-gray-700">
                      <CityLinks cities={row.cities} routes={routes} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 leading-relaxed text-gray-600">{d.corridorsNote}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold text-brand-navy">{d.lawTitle}</h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">{d.lawLead}</p>
          <ul className="mt-6 space-y-5">
            {d.lawItems.map((item) => (
              <li key={item.title} className="leading-relaxed text-gray-700">
                <span className="font-semibold text-brand-navy">{item.title}.</span> {item.body}
              </li>
            ))}
          </ul>
          <p className="mt-6 leading-relaxed text-gray-600">
            {d.lawHelpBefore}{" "}
            <Link href={routes.helpCaseWorth} className="text-brand-red underline hover:text-brand-red-dark">
              {d.lawHelpWorth}
            </Link>{" "}
            {d.lawHelpAnd}{" "}
            <Link href={routes.helpAverageSettlement} className="text-brand-red underline hover:text-brand-red-dark">
              {d.lawHelpAverage}
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold text-brand-navy">{d.stepsTitle}</h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">{d.stepsLead}</p>
          <ol className="mt-6 list-decimal space-y-4 pl-5 text-gray-700">
            {d.steps.map((step) => (
              <li key={step} className="leading-relaxed pl-1">
                {step}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-3xl font-bold text-brand-navy">{d.citiesTitle}</h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">{d.citiesLead}</p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-gray-300">
                  <th className="py-3 pr-4 font-bold text-brand-navy">{d.citiesHeaders.region}</th>
                  <th className="py-3 font-bold text-brand-navy">{d.citiesHeaders.cities}</th>
                </tr>
              </thead>
              <tbody>
                {d.cityRegions.map((region) => (
                  <tr key={region.name} className="border-b border-gray-200 align-top">
                    <td className="py-3 pr-4 font-semibold text-brand-navy">{region.name}</td>
                    <td className="py-3 text-gray-700">
                      <CityLinks cities={region.cities} routes={routes} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 leading-relaxed text-gray-600">
            {d.citiesFootnote}{" "}
            <Link href={routes.areas} className="text-brand-red underline hover:text-brand-red-dark">
              {d.citiesAreasLink}
            </Link>
            .
          </p>
          <p className="mt-4 leading-relaxed text-gray-600">
            If the crash was in Dallas County, start with our guide to a{" "}
            <Link href={routes.dallas} className="text-brand-red underline hover:text-brand-red-dark">
              Dallas truck crash lawsuit
            </Link>
            .
          </p>
          <p className="mt-4 leading-relaxed text-gray-600">
            {d.languageSwitchBefore}{" "}
            <Link href={ROUTES.es.truckAccident} className="text-brand-red underline hover:text-brand-red-dark">
              {d.languageSwitchLink}
            </Link>
            {d.languageSwitchAfter}
          </p>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-center text-3xl font-bold text-brand-navy">{d.faqTitle}</h2>
          <div className="mt-10">
            <FAQAccordion items={[...d.faq]} />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-3xl font-bold text-brand-navy">{d.finalTitle}</h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">{d.finalBody}</p>
        </div>
      </section>

      <CTASection dict={dict} locale="en" />
    </PageShell>
  );
}
