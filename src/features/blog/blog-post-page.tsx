import { Fragment } from "react";
import Link from "next/link";

import { BLOG_PATH } from "@/constants/site";
import { formatBlogDate } from "@/constants/blog";
import { BlogCover } from "@/components/blog-cover";
import { Card } from "@/components/card";
import { Container } from "@/components/container";

import type { BlogBlock, BlogPost } from "@/constants/blog";

interface BlogPostPageProps {
  post: BlogPost;
  related: BlogPost[];
}

const Block = ({ block }: { block: BlogBlock }) => {
  if (block.type === "h2") {
    return <h2 className="font-sans text-xl font-bold tracking-tight">{block.text}</h2>;
  }
  if (block.type === "quote") {
    return (
      <blockquote className="border-l-2 border-primary pl-4 font-sans text-base font-medium leading-relaxed text-on-surface">
        {block.text}
      </blockquote>
    );
  }
  if (block.type === "ul") {
    return (
      <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-on-surface-muted md:text-base">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return (
    <p className="text-sm leading-relaxed text-on-surface-muted md:text-base">{block.text}</p>
  );
};

export const BlogPostPage = ({ post, related }: BlogPostPageProps) => {
  return (
    <Container className="space-y-16 py-28">
      <article className="mx-auto max-w-3xl space-y-8">
        <header className="space-y-4">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
            <Link href={BLOG_PATH} className="hover:text-primary-strong">
              Floor notes
            </Link>
          </p>
          <h1 className="font-sans text-3xl font-extrabold tracking-tight md:text-4xl">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-3 font-mono text-[11px] uppercase tracking-wider text-on-surface-muted">
            <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
            <span aria-hidden="true">|</span>
            <span>{post.readMinutes} min read</span>
            {post.tags.map((tag) => (
              <Fragment key={tag}>
                <span aria-hidden="true">|</span>
                <span>{tag}</span>
              </Fragment>
            ))}
          </div>
        </header>
        <BlogCover
          cover={post.cover}
          priority
          sizes="(min-width: 768px) 768px, 100vw"
          className="aspect-[16/9] rounded-2xl"
        />
        <div className="space-y-6">
          {post.body.map((block, index) => (
            <Block key={`${post.slug}-${index}`} block={block} />
          ))}
        </div>
      </article>
      {related.length > 0 ? (
        <div className="mx-auto max-w-3xl space-y-6">
          <h2 className="font-sans text-lg font-bold">Keep reading</h2>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`${BLOG_PATH}/${item.slug}`}>
                  <Card className="flex h-full flex-col overflow-hidden p-0!">
                    <BlogCover
                      cover={item.cover}
                      sizes="(min-width: 640px) 40vw, 100vw"
                      className="aspect-[16/9]"
                    />
                    <div className="flex flex-col gap-2 p-5">
                      <p className="font-mono text-[11px] text-on-surface-muted">
                        {formatBlogDate(item.date)}
                      </p>
                      <h3 className="font-sans text-base font-bold">{item.title}</h3>
                      <p className="line-clamp-2 text-sm text-on-surface-muted">{item.excerpt}</p>
                    </div>
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </Container>
  );
};
