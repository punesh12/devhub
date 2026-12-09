import { ABOUT_SEO } from "@/constants/seo";
import { JsonLd } from "@/components/json-ld";
import { AboutPage } from "@/features/about/about-page";
import { breadcrumbJsonLd } from "@/lib/json-ld";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata(ABOUT_SEO);

export default function AboutRoute() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: ABOUT_SEO.path },
        ])}
      />
      <AboutPage />
    </>
  );
}
