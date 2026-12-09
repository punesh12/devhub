import { HOME_SEO } from "@/constants/seo";
import { JsonLd } from "@/components/json-ld";
import { HomePage } from "@/features/home/home-page";
import { homeOfferingsJsonLd } from "@/lib/json-ld";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata(HOME_SEO);

export default function Home() {
  return (
    <>
      <JsonLd data={homeOfferingsJsonLd} />
      <HomePage />
    </>
  );
}
