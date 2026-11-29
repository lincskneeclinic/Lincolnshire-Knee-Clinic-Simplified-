import React from "react";
import { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Urgent Knee Advice | Red-Flag Symptoms | Lincolnshire Knee Clinic",
  description:
    "Guidance on red-flag knee symptoms requiring emergency or urgent medical attention. Lincolnshire Knee Clinic does not provide emergency care — find out where to seek help.",
  alternates: {
    canonical: `${SITE_URL}/urgent-advice`,
  },
  openGraph: {
    title: "Urgent Knee Advice | Red-Flag Symptoms | Lincolnshire Knee Clinic",
    description:
      "Guidance on red-flag knee symptoms requiring emergency or urgent medical attention. Lincolnshire Knee Clinic does not provide emergency care — find out where to seek help.",
    url: `${SITE_URL}/urgent-advice`,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/brand/lkc-logo-k-transparent.png`,
        width: 800,
        height: 800,
        alt: "Lincolnshire Knee Clinic logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Urgent Knee Advice | Red-Flag Symptoms | Lincolnshire Knee Clinic",
    description:
      "Guidance on red-flag knee symptoms requiring emergency or urgent medical attention. Lincolnshire Knee Clinic does not provide emergency care.",
  },
};

export default function UrgentAdvice() {
  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-10 md:py-16 font-sans">
      <Breadcrumbs items={[{ label: "Urgent Advice" }]} />

      <PageHeader
        category="Patient Safety"
        title="Urgent Medical Advice"
        subtitle="Guidance for red-flag symptoms requiring emergency or immediate medical attention."
      />

      <div className="bg-status-error-bg border border-status-error/30 p-6 md:p-8 rounded-xl text-status-error mb-8">
        <h2 className="font-serif text-xl md:text-2xl font-bold mb-3">
          Lincolnshire Knee Clinic does not provide emergency medical care.
        </h2>
        <p className="text-base leading-relaxed">
          Our website and administrative teams do not monitor enquiries for urgent or emergency
          medical problems. We cannot provide immediate clinical assessments or medical advice for
          acute injuries or post-surgical complications.
        </p>
      </div>

      <div className="space-y-8">
        <Section
          title="Call 999 or go to A&E now if you have"
          badge="Emergency"
          items={[
            "An open wound, visible bone, or an obvious deformity or dislocation after an injury",
            "A cold, pale, blue or numb foot or leg, or loss of feeling or movement below the knee",
            "A hot, red, swollen knee with fever, shivering or feeling very unwell (possible joint infection, which needs same-day hospital assessment)",
            "Sudden severe pain and you cannot put weight on the leg after an injury",
          ]}
        />

        <Section
          title="Use NHS 111 the same day if"
          badge="Urgent, not life-threatening"
          items={[
            "Knee pain is getting rapidly worse or is not controlled by your usual pain relief",
            "Your knee has newly locked, or you cannot straighten it",
            "Swelling, redness or warmth is increasing but you otherwise feel well",
          ]}
          footer={
            <div className="flex gap-4 mt-4">
              <a
                href="https://111.nhs.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-clinical-blue hover:bg-deep-navy text-white font-semibold text-sm px-4 py-2 rounded-xl transition-colors"
              >
                NHS 111 Online
              </a>
              <span className="inline-flex items-center text-text-primary font-bold text-sm">
                Or call 111
              </span>
            </div>
          }
        />

        <Section
          title="If you have recently had knee surgery"
          badge="After surgery"
          items={[
            "Calf pain, swelling, warmth or redness in one leg (possible blood clot): attend A&E",
            "Chest pain or difficulty breathing (possible clot on the lung): call 999",
            "Wound leakage or splitting, fever or chills, or increasing pain: contact the hospital ward or your clinical team using the numbers in your discharge paperwork during working hours. Out of hours, attend A&E",
          ]}
        />

        {/* Governance Info */}
        <div className="mt-8 pt-6 border-t border-border-clinical/30 text-xs text-text-muted space-y-1">
          <p className="font-bold text-text-secondary">Clinical Safety & Triage Guidance</p>
          <p>Reviewed by: Mr Ricardo J Pacheco, FRCS (Tr & Orth), GMC 4145976</p>
          <p>Last reviewed: 29 November 2026</p>
        </div>
      </div>
    </div>
  );
}

function Section({
  title,
  badge,
  items,
  footer,
}: {
  title: string;
  badge: string;
  items: string[];
  footer?: React.ReactNode;
}) {
  return (
    <section className="bg-soft-blue border border-transparent rounded-xl p-6 md:p-8 shadow-[0_4px_20px_rgba(8,47,73,0.02)]">
      <p className="text-xs font-bold uppercase tracking-wider text-text-muted mb-1">{badge}</p>
      <h2 className="font-serif text-lg md:text-xl font-bold text-deep-navy mb-3">{title}</h2>
      <ul className="list-disc pl-5 text-text-primary text-base leading-relaxed space-y-1.5">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {footer}
    </section>
  );
}
