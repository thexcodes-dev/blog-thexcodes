import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PostCard from "@/components/blog/PostCard";
import PostImage, { postImageUrl } from "@/components/blog/PostImage";
import ShareButtons from "@/components/blog/ShareButtons";
import TagChip from "@/components/blog/TagChip";
import { isLocale } from "@/i18n/config";
import { company } from "@/lib/company";
import { getPost, getPostsBySession } from "@/lib/hygraph";

export const dynamicParams = true;
export const revalidate = 1800;

export function generateStaticParams() {
  return [];
}

function canonicalUrl(slug: string) {
  return `${company.site}/pt/blog/${encodeURIComponent(slug)}`;
}

export async function generateMetadata({ params }: PageProps<"/[locale]/blog/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: locale === "en" ? "Article not found" : "Artigo não encontrado" };

  const canonical = canonicalUrl(post.slug);
  const image = postImageUrl(post.imageUrl);
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      locale: "pt_BR",
      siteName: company.brand,
      url: canonical,
      title: post.title,
      description: post.description ?? undefined,
      publishedTime: post.availableAt ?? undefined,
      authors: post.teacher ? [post.teacher.name] : undefined,
      images: image ? [{ url: image, alt: post.imageLabel ?? undefined }] : undefined,
    },
  };
}

export default async function Page({ params }: PageProps<"/[locale]/blog/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const post = await getPost(slug);
  if (!post) notFound();

  const isEnglish = locale === "en";
  const canonical = canonicalUrl(post.slug);
  const session = post.sessions[0];
  const related = session
    ? (await getPostsBySession(session.slug, 4)).filter((entry) => entry.slug !== post.slug).slice(0, 3)
    : [];
  const date = post.availableAt ? new Date(post.availableAt) : null;
  const publishedAt = date && !Number.isNaN(date.getTime()) ? date : null;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    url: canonical,
    mainEntityOfPage: canonical,
    headline: post.title,
    description: post.description ?? undefined,
    image: postImageUrl(post.imageUrl),
    datePublished: publishedAt?.toISOString(),
    author: post.teacher ? { "@type": "Person", name: post.teacher.name } : undefined,
    publisher: { "@type": "Organization", name: company.brand, url: company.site },
    articleSection: session?.title,
    inLanguage: "pt-BR",
  };

  return (
    <div className="container-page pb-20 pt-10 sm:pt-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <article className="mx-auto max-w-4xl">
        <Link href={`/${locale}/blog`} className="inline-flex items-center gap-2 text-sm font-medium text-brand-400 hover:underline">
          <ArrowLeft aria-hidden="true" className="size-4" />
          {isEnglish ? "Back to the blog" : "Voltar para o blog"}
        </Link>
        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-2" lang="pt-BR">
            {post.sessions.map((tag) => <TagChip key={tag.slug} locale={locale} slug={tag.slug} title={tag.title} />)}
          </div>
          <h1 lang="pt-BR" className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {post.title}
          </h1>
          {post.description && <p lang="pt-BR" className="mt-4 text-lg leading-relaxed text-ink-200">{post.description}</p>}
          {(post.teacher || publishedAt) && (
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-300">
              {post.teacher && <span className="font-medium text-ink-100">{post.teacher.name}</span>}
              {publishedAt && (
                <time dateTime={publishedAt.toISOString()}>
                  {new Intl.DateTimeFormat(isEnglish ? "en" : "pt-BR", { dateStyle: "long", timeZone: "UTC" }).format(publishedAt)}
                </time>
              )}
            </div>
          )}
          <PostImage
            url={post.imageUrl}
            alt={post.imageLabel ?? ""}
            className="mt-8 aspect-video rounded-2xl border border-white/5"
            priority
          />
        </header>
        <div className="mx-auto mt-10 max-w-3xl">
          {post.text?.html && (
            <div
              lang="pt-BR"
              className="prose prose-lg prose-invert mb-10 max-w-none wrap-break-word prose-a:text-brand-400 prose-a:decoration-brand-400/50 hover:prose-a:text-brand-300 prose-code:rounded prose-code:bg-brand-400/10 prose-code:px-1.5 prose-code:text-brand-300 prose-code:before:content-none prose-code:after:content-none prose-pre:overflow-x-auto prose-pre:border prose-pre:border-white/10 prose-pre:bg-ink-900 prose-pre:text-ink-100 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-inherit"
              dangerouslySetInnerHTML={{ __html: post.text.html }}
            />
          )}
          <ShareButtons locale={locale} title={post.title} url={canonical} />
        </div>
      </article>
      {related.length > 0 && (
        <section aria-labelledby="related-title" className="mt-16 border-t border-white/10 pt-9">
          <h2 id="related-title" className="mb-5 font-display text-3xl font-semibold text-white">
            {isEnglish ? "More articles" : "Mais artigos"}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((entry) => <PostCard key={entry.slug} post={entry} locale={locale} />)}
          </div>
        </section>
      )}
    </div>
  );
}
