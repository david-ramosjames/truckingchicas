import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary } from "@/dictionaries";
import { SITE_URL, ROUTES, PHONE_NUMBER, PHONE_DISPLAY } from "@/lib/constants";
import PageShell from "@/components/PageShell";
import JsonLd from "@/components/JsonLd";
import { localBusinessSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: "Acuerdo Promedio de un Accidente de 18 Ruedas en Texas" },
  description: "Cómo se calcula un acuerdo de accidente de 18 ruedas en Texas, con un veredicto público. No hay un promedio único. Consulta gratis.",
  alternates: {
    canonical: `${SITE_URL}/es/ayuda-accidente-camion/acuerdo-promedio-18-ruedas`,
    languages: {
      en: `${SITE_URL}/truck-accident-help/average-18-wheeler-settlement`,
      es: `${SITE_URL}/es/ayuda-accidente-camion/acuerdo-promedio-18-ruedas`,
      "x-default": `${SITE_URL}/truck-accident-help/average-18-wheeler-settlement`,
    },
  },
};

export default function AcuerdoPromedio18RuedasES() {
  const dict = getDictionary("es");
  const d = dict.helpHub;
  const q = d.questions[8];
  const routes = ROUTES.es;

  return (
    <PageShell dict={dict} locale="es">
      <JsonLd data={localBusinessSchema("es")} />
      <JsonLd data={breadcrumbSchema([{ name: "Inicio", url: "/es" }, { name: "Ayuda con Accidentes de Camión", url: "/es/ayuda-accidente-camion" }, { name: q.fullTitle, url: `/es/ayuda-accidente-camion/acuerdo-promedio-18-ruedas` }])} />
      <JsonLd data={faqSchema([{ q: q.fullTitle, a: q.summary }])} />

      <section className="bg-brand-navy py-16 text-white">
        <div className="mx-auto max-w-3xl px-4">
          <nav className="mb-6 text-sm text-gray-400">
            <Link href="/es" className="hover:text-white">Inicio</Link>
            <span className="mx-2">/</span>
            <Link href="/es/ayuda-accidente-camion" className="hover:text-white">Ayuda con Accidentes de Camión</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{q.fullTitle}</span>
          </nav>
          <h1 className="text-3xl font-bold md:text-4xl">{q.fullTitle}</h1>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <div className="rounded-xl border border-brand-coral/20 bg-brand-cream p-6 mb-10">
            <p className="text-sm font-bold uppercase tracking-wider text-brand-coral mb-2">Respuesta Rápida</p>
            <p className="text-lg leading-relaxed text-gray-700">{q.summary}</p>
          </div>

          <div className="prose prose-lg max-w-none">
            {q.fullContent.split("\n\n").map((paragraph, i) => (
              <p key={i} className="mb-6 leading-relaxed text-gray-600">{paragraph}</p>
            ))}
            <h2 className="mb-4 mt-10 text-2xl font-bold text-brand-navy">Cómo se calcula un acuerdo de 18 ruedas en Texas</h2>
            <p className="mb-6 leading-relaxed text-gray-600">No hay un promedio oficial. Un acuerdo, o un veredicto, se arma con las mismas piezas y después se reduce por la culpa y por lo que el seguro puede pagar.</p>
            <p className="mb-6 leading-relaxed text-gray-600">Los daños económicos son las facturas y el sueldo: atención médica pasada y futura, salarios perdidos, menor capacidad de ganar y daño a la propiedad. Los daños no económicos cubren el dolor, la angustia, la desfiguración y el impedimento físico. Texas no usa un multiplicador fijo. Si la conducta fue especialmente imprudente, un jurado puede considerar daños punitivos, que no aplican en un caso común de negligencia.</p>
            <p className="mb-6 leading-relaxed text-gray-600">Después va la culpa. Texas usa responsabilidad comparativa modificada. Si usted tiene 51% o más de la culpa, no recupera nada. Si tiene 50% o menos, la cantidad se reduce en su porcentaje. El número que escribe el jurado no es el cheque. Lo limita la póliza. Las reglas federales exigen al menos $750,000 para muchos camiones de carga, $1 millón para petróleo y $5 millones para ciertas cargas peligrosas. Un veredicto por encima de la póliza no es dinero cobrado.</p>
            <p className="mb-6 leading-relaxed text-gray-600">Un caso público de Texas muestra esa cuenta, y también por qué un veredicto no es una promesa. En Werner Enterprises, Inc. v. Blake, un jurado del Condado de Harris revisó un choque del 30 de diciembre de 2014 en la I-20 cerca de Odessa. Una pickup perdió el control, cruzó el camellón y golpeó un tráiler de Werner. Zackery Blake, de siete años, murió. Su hermana Brianna, de doce, quedó cuadripléjica. El jurado otorgó $16,500,000 a Jennifer Blake, $5,000,000 a Nathan Blake y $68,187,994 a Brianna Blake. Asignó 70% de la responsabilidad a empleados de Werner distintos del conductor, 14% al conductor y 16% al conductor de la pickup. Werner informó a la SEC un veredicto bruto de unos $89.7 millones. El tribunal después firmó un fallo de más de $100 millones con intereses.</p>
            <p className="mb-6 leading-relaxed text-gray-600">El 27 de junio de 2025, la Corte Suprema de Texas revocó ese fallo y dictó sentencia a favor de Werner y del conductor. Sostuvo que la pérdida de control de la pickup fue la única causa próxima. Vea Werner Enterprises, Inc. v. Blake, No. 23-0493 (Tex. 27 de junio de 2025), y el Form 8-K de Werner del 17 de mayo de 2018. Las cifras publicadas muestran cómo un jurado separa el daño de cada persona y reparte la culpa. No son un promedio, y la familia no conservó ese fallo. El veredicto de otro bufete no predice su caso.</p>
            <p className="mb-6 text-sm leading-relaxed text-gray-500">
              Fuentes:{" "}
              <a href="https://www.txcourts.gov/media/1460821/230493.pdf" className="underline" target="_blank" rel="noopener noreferrer">Opinión de la Corte Suprema de Texas</a>
              {" · "}
              <a href="https://www.sec.gov/Archives/edgar/data/793074/000079307418000024/wern-20180517x8k.htm" className="underline" target="_blank" rel="noopener noreferrer">Form 8-K de Werner, 17 de mayo de 2018</a>
            </p>
          </div>

          <div className="mt-12 rounded-xl bg-brand-navy p-8 text-center text-white">
            <h2 className="text-2xl font-bold">¿Necesita Ayuda con Su Caso?</h2>
            <p className="mt-2 text-gray-300">Obtenga una consulta gratuita y sin compromiso de nuestro bufete de accidentes de camión.</p>
            <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a href={`tel:+1${PHONE_NUMBER}`} className="btn-lift inline-flex items-center gap-2 rounded-xl bg-brand-red px-8 py-4 text-lg font-bold shadow-lg transition-colors hover:bg-brand-red-light">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                Llame Ahora: {PHONE_DISPLAY}
              </a>
              <Link href={routes.contact} className="btn-lift rounded-xl bg-brand-coral px-8 py-4 text-lg font-bold shadow-lg transition-colors hover:bg-brand-coral-light">
                Evaluación Gratis
              </Link>
            </div>
            <p className="mt-4 text-sm text-gray-400">{dict.cta.microcopy}</p>
          </div>

          <div className="mt-12">
            <h3 className="text-xl font-bold text-brand-navy">Preguntas Relacionadas</h3>
            <div className="mt-4 space-y-3">
              {d.questions.filter((_, i) => i !== 8).slice(0, 4).map((related) => (
                <Link key={related.slug} href={routes[related.slug as keyof typeof routes]} className="block rounded-lg border border-gray-200 px-5 py-3 text-brand-navy transition-colors hover:border-brand-coral hover:text-brand-coral">
                  {related.question}
                </Link>
              ))}
            </div>
            <div className="mt-6">
              <Link href="/es/ayuda-accidente-camion" className="inline-flex items-center gap-1 font-medium text-brand-coral hover:text-brand-rose">
                <svg className="h-4 w-4 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                Volver a todas las preguntas
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
