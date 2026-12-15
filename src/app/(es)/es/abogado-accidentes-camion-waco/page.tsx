import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { IMAGES } from "@/lib/images";
import CityLawsuitSection from "@/components/CityLawsuitSection";
import { getDictionary } from "@/dictionaries";
import { SITE_URL, ROUTES, PHONE_NUMBER, PHONE_DISPLAY } from "@/lib/constants";
import PageShell from "@/components/PageShell";
import HeroSection from "@/components/HeroSection";
import CTASection from "@/components/CTASection";
import FAQAccordion from "@/components/FAQAccordion";
import NearbyAreas from "@/components/NearbyAreas";
import JsonLd from "@/components/JsonLd";
import { cityLegalServiceSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";

const WACO_TITLE = "Abogados de Accidentes de Camión en Waco, TX";
const WACO_DESCRIPTION =
  "¿Lo chocó un camión o tráiler en Waco? Abogados que hablan español. Consulta gratis y no cobramos si no ganamos. Casos en el Condado de McLennan.";

export const metadata: Metadata = {
  title: { absolute: WACO_TITLE },
  description: WACO_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/es/abogado-accidentes-camion-waco`,
    languages: {
      en: `${SITE_URL}/truck-accident-lawyer-waco`,
      es: `${SITE_URL}/es/abogado-accidentes-camion-waco`,
      "x-default": `${SITE_URL}/truck-accident-lawyer-waco`,
    },
  },
  openGraph: {
    title: WACO_TITLE,
    description: WACO_DESCRIPTION,
    url: `${SITE_URL}/es/abogado-accidentes-camion-waco`,
  },
};

export default function WacoPageES() {
  const dict = getDictionary("es");
  const d = dict.cityPages.waco;
  const cp = dict.cityPages;
  const routes = ROUTES.es;

  return (
    <PageShell dict={dict} locale="es">
      <JsonLd data={cityLegalServiceSchema("Waco", "TX", "es", "/es/abogado-accidentes-camion-waco")} />
      <JsonLd data={breadcrumbSchema([{ name: "Inicio", url: "/es" }, { name: "Áreas que Servimos", url: "/es/areas-que-servimos" }, { name: "Waco", url: "/es/abogado-accidentes-camion-waco" }])} />
      <JsonLd data={faqSchema(d.faq)} />

      <HeroSection dict={dict} locale="es" headline={d.heroHeadline} subhead={d.heroSubhead} />

      <section className="border-y border-gray-200 bg-brand-cream py-4">
        <div className="mx-auto max-w-3xl px-4 text-center text-base font-semibold text-brand-navy">
          Servimos Waco y el Condado de McLennan. Llame ahora:{" "}
          <a href={`tel:+1${PHONE_NUMBER}`} className="underline hover:text-brand-red">{PHONE_DISPLAY}</a>
        </div>
      </section>

      {/* City photo */}
      <section className="py-12">
        <div className="mx-auto max-w-3xl px-4">
          <Image
            src={IMAGES.cities.waco}
            alt="Waco, Texas"
            width={1774}
            height={887}
            className="h-auto w-full rounded-xl"
            sizes="(max-width: 768px) calc(100vw - 32px), 736px"
          />
        </div>
      </section>

      {/* Contenido Local */}
      <section className="pb-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold text-brand-navy">{d.localTitle}</h2>
          <p className="mt-6 text-lg leading-relaxed text-gray-600">{d.localContent}</p>
          {d.localDetails.map((para) => (
            <p key={para} className="mt-4 text-lg leading-relaxed text-gray-600">{para}</p>
          ))}
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            Los choques al oeste de la I-35, alrededor de Fort Cavazos, están en nuestra página de{" "}
            <Link href={routes.killeen} className="font-semibold text-brand-navy underline hover:text-brand-red">
              abogado de accidentes de camión en Killeen
            </Link>
            .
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


      {/* City map */}
      <section className="bg-gray-50 py-12">
        <div className="mx-auto max-w-3xl px-4">
          <Image
            src={IMAGES.maps.waco}
            alt="Mapa de Waco, Texas y carreteras cercanas"
            width={1300}
            height={676}
            className="h-auto w-full rounded-xl"
            sizes="(max-width: 768px) calc(100vw - 32px), 736px"
          />
        </div>
      </section>

      {/* Carreteras y Zonas de Peligro */}
      <CityLawsuitSection cityKey="waco" locale="es" />

      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-center text-3xl font-bold text-brand-navy">
            Carreteras Peligrosas y Puntos Críticos de Accidentes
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
            <h3 className="text-xl font-bold text-brand-navy">Ubicaciones de Alto Riesgo en Waco</h3>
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

      {/* Servicios */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-bold text-brand-navy">{cp.servicesTitle}</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {cp.services.map((s) => (
              <div key={s.title} className="card-lift card-border-left rounded-lg bg-white p-6 shadow-md">
                <h3 className="text-lg font-bold text-brand-navy">{s.title}</h3>
                <p className="mt-2 text-gray-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection dict={dict} locale="es" variant="dark" />

      {/* Por Qué Elegirnos */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-bold text-brand-navy">{cp.whyUsTitle}</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {cp.whyUsItems.map((item) => (
              <div key={item.title} className="card-lift rounded-xl bg-white p-6 shadow-md">
                <h3 className="text-lg font-bold text-brand-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-center text-3xl font-bold text-brand-navy">
            Preguntas Frecuentes: Waco
          </h2>
          <div className="mt-10">
            <FAQAccordion items={d.faq} />
          </div>
        </div>
      </section>

      {/* Áreas Cercanas */}
      <section className="py-8">
        <div className="mx-auto max-w-3xl px-4">
          <p className="text-lg leading-relaxed text-gray-600">
            ¿Su accidente fue en otra parte de Texas? Vea nuestros{" "}
            <Link href={routes.truckAccident} className="font-semibold text-brand-red underline">abogados de accidentes de camión en Texas</Link>.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            Versión en inglés:{" "}
            <Link href={ROUTES.en.waco} className="font-semibold text-brand-navy underline hover:text-brand-red">Truck accident lawyer in Waco (English version)</Link>
          </p>
        </div>
      </section>


<NearbyAreas currentCity="waco" locale="es" />

      {/* CTA Final */}
      <section className="bg-brand-cream py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-3xl font-bold text-brand-navy">{cp.finalCtaHeading}</h2>
          <p className="mt-4 text-lg text-gray-600">{cp.finalCtaSubhead}</p>
          <div className="mt-8">
            <a
              href={`tel:+1${PHONE_NUMBER}`}
              className="btn-lift btn-glow-coral inline-flex items-center gap-3 rounded-xl bg-brand-red px-10 py-4 text-lg font-bold text-white shadow-lg transition-colors hover:bg-brand-red-light"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="lg:hidden">Llame Ahora — Consulta Gratis</span><span className="hidden lg:inline">Llame Ahora: {PHONE_DISPLAY}</span>
            </a>
          </div>
          <p className="mt-4 text-sm text-gray-500">{dict.cta.microcopy}</p>
        </div>
      </section>
    </PageShell>
  );
}
