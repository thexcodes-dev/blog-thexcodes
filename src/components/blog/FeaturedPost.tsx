import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { PostSummary } from "@/lib/hygraph";
import PostImage from "./PostImage";
import TagChip from "./TagChip";

export default function FeaturedPost({ post, locale }: { post: PostSummary; locale: Locale }) {
  const session = post.sessions[0];

  return (
    <article lang="pt-BR" className="grid overflow-hidden rounded-2xl border border-white/5 bg-ink-900 md:grid-cols-2">
      <PostImage
        url={post.imageUrl}
        alt={post.imageLabel ?? ""}
        className="aspect-video md:aspect-auto md:min-h-80"
        priority
      />
      <div className="flex flex-col items-start justify-center p-6 sm:p-8 lg:p-10">
        {session && <TagChip locale={locale} slug={session.slug} title={session.title} />}
        <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white lg:text-4xl">
          <Link href={`/${locale}/blog/${encodeURIComponent(post.slug)}`} className="group hover:text-brand-400">
            {post.title}
            <ArrowUpRight
              aria-hidden="true"
              className="ml-2 inline size-5 align-baseline text-brand-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </h2>
        {post.description && <p className="mt-4 leading-relaxed text-ink-200">{post.description}</p>}
        {post.teacher && <p className="mt-5 text-sm font-medium text-ink-300">{post.teacher.name}</p>}
      </div>
    </article>
  );
}
