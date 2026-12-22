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
  title: { absolute: "Abogado de Accidentes de Camiones FedEx y UPS en Texas" },
  description: "¿Lo golpeó un camión de FedEx, UPS o Amazon en Texas? Aclaramos quién empleaba al conductor. Consulta gratis. No cobramos si no ganamos.",
  alternates: {
    canonical: `${SITE_URL}/es/abogado-accidentes-camion-reparto`,
    languages: {
      en: `${SITE_URL}/fedex-ups-truck-accident-lawyer`,
      es: `${SITE_URL}/es/abogado-accidentes-camion-reparto`,
      "x-default": `${SITE_URL}/fedex-ups-truck-accident-lawyer`,
    },
  },
};

export default function DeliveryTruckPageES() {
  const dict = getDictionary("es");
  const d = dict.deliveryTruck;
  const routes = ROUTES.es;

  return (
    <PageShell dict={dict} locale="es">
      <JsonLd data={localBusinessSchema("es")} />
      <JsonLd data={breadcrumbSchema([{ name: "Inicio", url: "/es" }, { name: d.title, url: "/es/abogado-accidentes-camion-reparto" }])} />
      <JsonLd data={faqSchema(d.faq)} />

      <HeroSection dict={dict} locale="es" headline={d.heroHeadline} subhead={d.heroSubhead} />

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold text-brand-navy">{d.introTitle}</h2>
          <div className="mt-6 overflow-hidden rounded-xl">
            <Image
              src={IMAGES.trucks.fedex}
              alt="Camión de reparto FedEx"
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

      <CTASection dict={dict} locale="es" variant="dark" />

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
          <h2 className="text-3xl font-bold text-brand-navy">Accidentes de Reparto de UPS y FedEx en Arlington</h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            Quien busca un abogado por un accidente de reparto de UPS en Arlington a menudo llega a esta página de todo el estado. Los choques ocurren en rutas locales: los camiones salen de almacenes a lo largo de la I-20 y la SH-360 y luego se detienen en vecindarios de Arlington y en el distrito de entretenimiento. Esos son casos del Condado de Tarrant. Están en nuestra página de{" "}
            <Link href={routes.arlington} className="font-semibold text-brand-navy underline hover:text-brand-red">
              abogado de accidentes de camión y 18 ruedas en Arlington
            </Link>
            , incluidos choques de UPS, FedEx y camiones de basura.
          </p>
        </div>
      </section>

      <section className="bg-gray-50 py-10">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-xl font-bold text-brand-navy">Páginas Relacionadas</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <HelpArticleLinks locale="es" className="text-brand-red underline hover:text-brand-red-dark" />
            <Link href={routes.truckAccident} className="text-brand-red underline hover:text-brand-red-dark">Abogado de Accidentes de Camión</Link>
            <Link href={routes.eighteenWheeler} className="text-brand-red underline hover:text-brand-red-dark">Accidentes de 18 Ruedas</Link>
            <Link href={routes.faq} className="text-brand-red underline hover:text-brand-red-dark">Preguntas Frecuentes</Link>
            <Link href={routes.sanAntonio} className="text-brand-red underline hover:text-brand-red-dark">Abogado de accidentes de 18 ruedas en San Antonio</Link>
            <Link href={routes.arlington} className="text-brand-red underline hover:text-brand-red-dark">Abogado de accidentes de camión en Arlington</Link>
          </div>
        </div>
      </section>

      
      
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-center text-3xl font-bold text-brand-navy">Preguntas frecuentes sobre esta práctica</h2>
          <div className="mt-10">
            <FAQAccordion items={[...d.faq]} />
          </div>
        </div>
      </section>
<section className="py-10">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-xl font-bold text-brand-navy">Páginas de ciudades relacionadas</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href={routes.arlington} className="text-brand-red underline hover:text-brand-red-dark">abogado de UPS y FedEx en Arlington</Link>
            <Link href={routes.plano} className="text-brand-red underline hover:text-brand-red-dark">abogado de camiones de reparto en Plano</Link>
            <Link href={routes.dallas} className="text-brand-red underline hover:text-brand-red-dark">abogado de accidentes de camión en Dallas</Link>
            <Link href={routes.sanAntonio} className="text-brand-red underline hover:text-brand-red-dark">abogado de camiones de reparto en San Antonio</Link>
            <Link href={routes.houston} className="text-brand-red underline hover:text-brand-red-dark">abogado de accidentes de camión en Houston</Link>
          </div>
        </div>
      </section>

<CTASection dict={dict} locale="es" />
    </PageShell>
  );
}
