import { NOT_FOUND_SEO } from "@/constants/seo";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  ...NOT_FOUND_SEO,
  noIndex: true,
});

export default function NotFound() {
  return (
    <Container className="flex min-h-[50vh] flex-col items-center justify-center gap-4 py-24 text-center">
      <p className="font-mono text-xs uppercase tracking-wider text-primary">404</p>
      <h1 className="font-sans text-2xl font-bold">Page not found</h1>
      <ButtonLink href="/" variant="primary">
        Back to the floor
      </ButtonLink>
    </Container>
  );
}
