import { LEGAL_EFFECTIVE_DATE } from "@/constants/legal";
import { PRIVACY_SECTIONS } from "@/constants/privacy";
import { PRIVACY_SEO } from "@/constants/seo";
import { JsonLd } from "@/components/json-ld";
import { LegalDocument } from "@/features/legal/legal-document";
import { breadcrumbJsonLd } from "@/lib/json-ld";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata(PRIVACY_SEO);

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy", path: PRIVACY_SEO.path },
        ])}
      />
      <LegalDocument
        eyebrow="Legal"
        title="Privacy policy"
        description={`Effective ${LEGAL_EFFECTIVE_DATE}. Written for students worldwide: GDPR / UK GDPR, India’s DPDP Act, 2023, and a California “do not sell” notice.`}
        sections={PRIVACY_SECTIONS}
      />
    </>
  );
}
