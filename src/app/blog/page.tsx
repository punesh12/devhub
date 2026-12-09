import { BLOG_POSTS } from "@/constants/blog";
import { BLOG_SEO } from "@/constants/seo";
import { JsonLd } from "@/components/json-ld";
import { BlogListPage } from "@/features/blog/blog-list-page";
import { breadcrumbJsonLd } from "@/lib/json-ld";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata(BLOG_SEO);

export default function BlogRoute() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: BLOG_SEO.path },
        ])}
      />
      <BlogListPage posts={BLOG_POSTS} />
    </>
  );
}
