import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { PostSummary } from "@/lib/hygraph";
import PostImage from "./PostImage";
import TagChip from "./TagChip";

export default function PostCard({ post, locale }: { post: PostSummary; locale: Locale }) {
  const session = post.sessions[0];

  return (
    <article lang="pt-BR" className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/5 bg-ink-900">
      <PostImage url={post.imageUrl} alt={post.imageLabel ?? ""} className="aspect-video border-b border-white/5" />
      <div className="flex flex-1 flex-col items-start px-5 py-5 sm:px-6">
        {session && <TagChip locale={locale} slug={session.slug} title={session.title} />}
        <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-white">
          <Link href={`/${locale}/blog/${encodeURIComponent(post.slug)}`} className="hover:text-brand-400">
            {post.title}
          </Link>
        </h3>
        {post.description && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-200">{post.description}</p>}
        {post.teacher && <p className="mt-auto pt-4 text-sm text-ink-300">{post.teacher.name}</p>}
      </div>
    </article>
  );
}
