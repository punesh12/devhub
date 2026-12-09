import { notFound } from "next/navigation";

import type { Metadata } from "next";

import { BLOG_POSTS, getBlogPost, getRelatedPosts } from "@/constants/blog";
import { BLOG_PATH } from "@/constants/site";
import { JsonLd } from "@/components/json-ld";
import { BlogPostPage } from "@/features/blog/blog-post-page";
import { blogPostingJsonLd, breadcrumbJsonLd } from "@/lib/json-ld";
import { buildMetadata } from "@/lib/seo";

interface BlogSlugPageProps {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () =>
  BLOG_POSTS.map((post) => ({ slug: post.slug }));

export const generateMetadata = async ({
  params,
}: BlogSlugPageProps): Promise<Metadata> => {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) {
    return buildMetadata({
      title: "Post not found",
      description: "This floor note does not exist.",
      path: `${BLOG_PATH}/${slug}`,
      noIndex: true,
    });
  }
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `${BLOG_PATH}/${post.slug}`,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.date,
    tags: post.tags,
    image: post.cover.src,
  });
};

export default async function BlogSlugRoute({ params }: BlogSlugPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) {
    notFound();
  }
  return (
    <>
      <JsonLd data={blogPostingJsonLd(post)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: BLOG_PATH },
          { name: post.title, path: `${BLOG_PATH}/${post.slug}` },
        ])}
      />
      <BlogPostPage post={post} related={getRelatedPosts(slug)} />
    </>
  );
}
