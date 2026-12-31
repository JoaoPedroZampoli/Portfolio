import type { Locale } from "@/i18n/config";
import type { Metadata } from "next";

import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PostCover } from "@/components/post-cover";
import { RevealTitle } from "@/components/reveal-title";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { formatDate, getPost, getPostSlugs } from "@/lib/blog";
import { localePath } from "@/lib/navigation";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const params = await Promise.all(
    locales.map(async (locale) => {
      const slugs = await getPostSlugs(locale);

      return slugs.map((slug) => ({ locale, slug }));
    }),
  );

  return params.flat();
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;

  if (!isLocale(locale)) return {};

  const post = await getPost(locale, slug);

  if (!post) return {};

  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
      tags: post.tags,
      ...(post.cover && { images: [{ url: post.cover, alt: post.coverAlt }] }),
    },
    ...(post.cover && {
      twitter: {
        card: "summary_large_image",
        title: post.title,
        description: post.summary,
        images: [post.cover],
      },
    }),
  };
}

/** A tipografia dos posts está em styles/blog.css. */
const mdxComponents = {
  a: ({ children, ...props }: React.ComponentPropsWithoutRef<"a">) => (
    <a
      rel="noreferrer"
      target={props.href?.startsWith("http") ? "_blank" : undefined}
      {...props}
    >
      {children}
    </a>
  ),
};

export default async function BlogPostPage({ params }: PageProps) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const dict = getDictionary(typedLocale);
  const post = await getPost(typedLocale, slug);

  if (!post) notFound();

  return (
    <article className="page post">
      <Link className="back" href={localePath(typedLocale, "/blog")}>
        {dict.blog.backToBlog}
      </Link>
      <RevealTitle as="h1" text={post.title} />
      <p className="date">
        <time dateTime={post.date}>{formatDate(post.date, typedLocale)}</time>,{" "}
        {post.readingTime} {dict.blog.minutesRead}
      </p>
      <PostCover
        priority
        alt={post.coverAlt}
        sizes="(min-width: 920px) 880px, 94vw"
        src={post.cover}
      />
      <div className="post-body">
        <MDXRemote components={mdxComponents} source={post.content} />
      </div>
    </article>
  );
}
