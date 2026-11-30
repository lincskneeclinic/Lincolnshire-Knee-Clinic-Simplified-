import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { ClinicInfoMapBlock } from "@/components/visuals/ClinicInfoMapBlock";
import Link from "next/link";
import {
  clinicLocations,
  clinicSchema,
  clinicTitle,
  getClinicById,
} from "@/data/clinics";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return clinicLocations.map((clinic) => ({ id: clinic.id }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const clinic = getClinicById(id);
  if (!clinic) return {};

  const title = `Knee Specialist in ${clinic.town} | ${clinic.name} | Lincolnshire Knee Clinic`;
  const description = `Consultant knee surgeon Mr Ricardo J Pacheco consults privately at ${clinic.name}, ${clinic.street}, ${clinic.town} ${clinic.postcode}. Call ${clinic.phone} to arrange an appointment.`;
  const url = `${SITE_URL}/clinics/${clinic.id}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website" },
    twitter: { card: "summary", title, description },
  };
}

export default async function ClinicLocationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const clinic = getClinicById(id);
  if (!clinic) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    ...clinicSchema(clinic, SITE_URL),
  };

  const others = clinicLocations.filter((c) => c.id !== clinic.id);

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-4 md:px-8 py-10 md:py-16 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Breadcrumbs
        items={[{ label: "Clinics", href: "/clinics" }, { label: clinicTitle(clinic) }]}
      />

      <PageHeader
        category="Private Practice Location"
        title={`Knee Clinic in ${clinic.town}`}
        subtitle={`Mr Ricardo J Pacheco, Consultant Trauma & Orthopaedic Surgeon, consults privately at ${clinic.name}, ${clinic.street}, ${clinic.town}, ${clinic.postcode}. Services here: ${clinic.services}.`}
      />

      <div className="my-8">
        <ClinicInfoMapBlock clinic={clinic} />
      </div>

      <section className="bg-pale-clinical-blue border border-border-clinical rounded-xl p-6 md:p-8">
        <h2 className="font-serif text-lg font-bold text-deep-navy mb-3">
          Other clinic locations
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
          {others.map((c) => (
            <li key={c.id}>
              <Link
                href={`/clinics/${c.id}`}
                className="text-clinical-teal font-bold hover:underline"
              >
                {clinicTitle(c)}
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-xs text-text-muted mt-4">
          <Link href="/clinics" className="hover:underline">
            View all locations
          </Link>
        </p>
      </section>
    </div>
  );
}
