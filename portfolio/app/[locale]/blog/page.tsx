import type { Locale } from "@/i18n/config";
import type { Metadata } from "next";

import Link from "next/link";
import { notFound } from "next/navigation";

import { PostCover } from "@/components/post-cover";
import { RevealTitle } from "@/components/reveal-title";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { formatDate, getPosts } from "@/lib/blog";
import { localePath } from "@/lib/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) return {};

  const dict = getDictionary(locale);

  return { title: dict.blog.title, description: dict.blog.subtitle };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const dict = getDictionary(typedLocale);
  const posts = await getPosts(typedLocale);

  return (
    <div className="page">
      <div className="map map-poa page-title">
        <div className="container">
          <RevealTitle as="h1" text={dict.blog.title} />
          <p>{dict.blog.subtitle}</p>
        </div>
      </div>

      <div className="container post-list">
        {posts.length === 0 ? (
          <p>{dict.blog.empty}</p>
        ) : (
          <ul>
            {posts.map((post) => (
              <li key={post.slug}>
                {/* Atalho para o mouse: o título já é o link de verdade. */}
                <Link
                  aria-hidden="true"
                  className="cover-link"
                  href={localePath(typedLocale, `/blog/${post.slug}`)}
                  tabIndex={-1}
                >
                  <PostCover
                    alt=""
                    sizes="(min-width: 861px) 280px, (min-width: 561px) 200px, 92vw"
                    src={post.cover}
                  />
                </Link>
                <RevealTitle
                  as="h2"
                  href={localePath(typedLocale, `/blog/${post.slug}`)}
                  text={post.title}
                />
                <small>
                  {post.draft ? (
                    dict.blog.draft
                  ) : (
                    <time dateTime={post.date}>
                      {formatDate(post.date, typedLocale)}
                    </time>
                  )}
                </small>
                <p>{post.summary}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
