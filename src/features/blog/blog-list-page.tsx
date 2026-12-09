import Link from "next/link";

import { BLOG_PATH } from "@/constants/site";
import { formatBlogDate } from "@/constants/blog";
import { BlogCover } from "@/components/blog-cover";
import { Card } from "@/components/card";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";

import type { BlogPost } from "@/constants/blog";

interface BlogListPageProps {
  posts: BlogPost[];
}

interface PostCardProps {
  post: BlogPost;
  featured: boolean;
}

const PostCard = ({ post, featured }: PostCardProps) => {
  return (
    <Link href={`${BLOG_PATH}/${post.slug}`} className="block h-full">
      <Card className="flex h-full flex-col overflow-hidden p-0! transition-transform duration-200 hover:-translate-y-0.5">
        <BlogCover
          cover={post.cover}
          priority={featured}
          sizes={featured ? "(min-width: 768px) 80vw, 100vw" : "(min-width: 768px) 40vw, 100vw"}
          className={featured ? "aspect-[16/9] md:aspect-[21/9]" : "aspect-[16/9]"}
        />
        <div className={`flex flex-1 flex-col justify-between gap-4 ${featured ? "p-6 lg:p-8" : "p-6"}`}>
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-on-surface-muted">
              <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
              <span>{post.readMinutes} min</span>
            </div>
            <h2
              className={`font-sans font-bold tracking-tight ${
                featured ? "text-2xl md:text-3xl" : "text-lg md:text-xl"
              }`}
            >
              {post.title}
            </h2>
            <p
              className={`text-sm leading-relaxed text-on-surface-muted ${
                featured ? "" : "line-clamp-3"
              }`}
            >
              {post.excerpt}
            </p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-primary/10 px-2.5 py-1 font-mono text-[11px] text-primary"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </Link>
  );
};

export const BlogListPage = ({ posts }: BlogListPageProps) => {
  return (
    <Container className="space-y-12 py-28">
      <PageHero
        eyebrow="Floor notes"
        title="Writing from the engineering floor"
        description="How we run review, AI, internships, and hiring support, without a placement poster."
      />
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {posts.map((post, index) => (
          <li key={post.slug} className={`h-full ${index === 0 ? "md:col-span-2" : ""}`}>
            <PostCard post={post} featured={index === 0} />
          </li>
        ))}
      </ul>
    </Container>
  );
};
