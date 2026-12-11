import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FeaturedPost from "@/components/blog/FeaturedPost";
import PostCard from "@/components/blog/PostCard";
import TagChip from "@/components/blog/TagChip";
import { isLocale } from "@/i18n/config";
import { company } from "@/lib/company";
import { getPosts, getPostsBySession, getSessions } from "@/lib/hygraph";

const descriptions = {
  pt: "Artigos sobre engenharia de software, carreira e tecnologia",
  en: "Articles on software engineering, careers, and technology",
};
const pageSize = 12;

export async function generateMetadata({ params }: PageProps<"/[locale]/blog">): Promise<Metadata> {
  const { locale } = await params;
  const isEnglish = locale === "en";
  const description = descriptions[isEnglish ? "en" : "pt"];
  return {
    title: "Blog",
    description,
    alternates: { canonical: `/${locale}/blog`, languages: { "pt-BR": "/pt/blog", en: "/en/blog" } },
    openGraph: {
      title: "Blog",
      description,
      type: "website",
      url: `/${locale}/blog`,
      siteName: company.brand,
      locale: isEnglish ? "en_US" : "pt_BR",
    },
  };
}

export default async function Page({ params, searchParams }: PageProps<"/[locale]/blog">) {
  const [{ locale }, { tag, page }] = await Promise.all([params, searchParams]);
  if (!isLocale(locale)) notFound();

  const isEnglish = locale === "en";
  const pageNumber = typeof page === "string" && /^\d{1,8}$/.test(page) ? Math.max(1, Number(page)) : 1;
  const activeTag = typeof tag === "string" && tag ? tag : undefined;
  const skip = (pageNumber - 1) * pageSize;
  const [sessions, posts] = await Promise.all([
    getSessions(),
    activeTag ? getPostsBySession(activeTag, pageSize + 1, skip) : getPosts(pageSize + 1, skip),
  ]);
  const visiblePosts = posts.slice(0, pageSize);
  const featured = pageNumber === 1 ? visiblePosts.shift() : undefined;
  const hasNext = posts.length > pageSize;

  function pageHref(number: number) {
    const query = new URLSearchParams();
    if (activeTag) query.set("tag", activeTag);
    if (number > 1) query.set("page", String(number));
    return `/${locale}/blog${query.size ? `?${query}` : ""}`;
  }

  return (
    <div className="container-page pb-20 pt-14 sm:pt-20">
      <header className="mb-9">
        <h1 className="font-display text-5xl font-bold tracking-tight text-white sm:text-6xl">Blog</h1>
        <p className="mt-4 text-lg text-ink-200">{descriptions[locale]}</p>
        {isEnglish && <p className="mt-2 text-sm text-ink-300">Articles are written in Portuguese</p>}
      </header>

      {(sessions.length > 0 || activeTag) && (
        <nav aria-label={isEnglish ? "Filter by topic" : "Filtrar por assunto"} className="mb-8 flex flex-wrap gap-2">
          <TagChip locale={locale} title={isEnglish ? "All articles" : "Todos os artigos"} active={!activeTag} />
          {sessions.map((session) => (
            <TagChip
              key={session.slug}
              locale={locale}
              slug={session.slug}
              title={session.title}
              active={activeTag === session.slug}
            />
          ))}
        </nav>
      )}

      {featured && <FeaturedPost post={featured} locale={locale} />}
      {visiblePosts.length > 0 && (
        <section aria-labelledby="blog-list" className={featured ? "mt-8" : undefined}>
          <h2 id="blog-list" className="sr-only">{isEnglish ? "Articles" : "Artigos"}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePosts.map((post) => <PostCard key={post.slug} post={post} locale={locale} />)}
          </div>
        </section>
      )}
      {posts.length === 0 && (
        <div className="grid justify-items-center rounded-2xl border border-white/5 bg-ink-900 px-5 py-16 text-center">
          <BookOpen aria-hidden="true" className="mb-4 size-7 text-brand-400" />
          <h2 className="font-display text-2xl font-semibold text-white">
            {isEnglish ? "No articles to show" : "Nenhum artigo para exibir"}
          </h2>
          {activeTag && (
            <Link href={`/${locale}/blog`} className="mt-4 font-medium text-brand-400 hover:underline">
              {isEnglish ? "See all articles" : "Ver todos os artigos"}
            </Link>
          )}
        </div>
      )}

      {(pageNumber > 1 || hasNext) && (
        <nav aria-label={isEnglish ? "Blog pages" : "Páginas do blog"} className="mt-10 flex justify-between gap-4">
          {pageNumber > 1 && (
            <Link href={pageHref(pageNumber - 1)} rel="prev" className="inline-flex items-center gap-2 text-brand-400 hover:underline">
              <ArrowLeft aria-hidden="true" className="size-4" />
              {isEnglish ? "Previous" : "Anterior"}
            </Link>
          )}
          {hasNext && (
            <Link href={pageHref(pageNumber + 1)} rel="next" className="ml-auto inline-flex items-center gap-2 text-brand-400 hover:underline">
              {isEnglish ? "Next" : "Próxima"}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
