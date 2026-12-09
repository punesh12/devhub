import { LEGAL_EFFECTIVE_DATE } from "@/constants/legal";
import { TERMS_SEO } from "@/constants/seo";
import { TERMS_SECTIONS } from "@/constants/terms";
import { JsonLd } from "@/components/json-ld";
import { LegalDocument } from "@/features/legal/legal-document";
import { breadcrumbJsonLd } from "@/lib/json-ld";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata(TERMS_SEO);

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms", path: TERMS_SEO.path },
        ])}
      />
      <LegalDocument
        eyebrow="Legal"
        title="Terms of enrollment"
        description={`Effective ${LEGAL_EFFECTIVE_DATE}. These terms apply to students worldwide. Mandatory consumer rights in your country of residence still apply.`}
        sections={TERMS_SECTIONS}
      />
    </>
  );
}
