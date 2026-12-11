import "server-only";
import { cache } from "react";

export type Session = {
  slug: string;
  title: string;
  color: string | null;
  bgColor: string | null;
};

export type PostSummary = {
  slug: string;
  title: string;
  description: string | null;
  imageUrl: string | null;
  imageLabel: string | null;
  teacher: { name: string } | null;
  sessions: Session[];
};

export type Post = PostSummary & {
  availableAt: string | null;
  text: { html: string } | null;
};

type Variables = Record<string, string | number | string[]>;

export async function hygraphFetch<T>(query: string, variables: Variables = {}): Promise<T | null> {
  const url = process.env.HYGRAPH_API_URL || process.env.NEXT_PUBLIC_API_URL;
  const token = process.env.HYGRAPH_READ_TOKEN || process.env.NEXT_PUBLIC_API_ACCESS_TOKEN;
  if (!url || !token) return null;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query, variables }),
      next: { revalidate: 1800 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return null;

    const result: { data?: T; errors?: unknown[] } = await response.json();
    return result.errors?.length ? null : (result.data ?? null);
  } catch {
    return null;
  }
}

const sessionFields = "slug title color bgColor";
const postFields = `
  slug title description imageUrl imageLabel
  teacher { name }
  sessions { ${sessionFields} }
`;

export async function getPosts(first: number, skip: number): Promise<PostSummary[]> {
  const data = await hygraphFetch<{ posts: PostSummary[] }>(
    `query GetPosts($first: Int, $skip: Int) {
      posts(orderBy: availableAt_DESC, first: $first, skip: $skip) { ${postFields} }
    }`,
    { first, skip },
  );
  return data?.posts ?? [];
}

export const getPost = cache(async (slug: string): Promise<Post | null> => {
  const data = await hygraphFetch<{ post: Post | null }>(
    `query GetPost($slug: String) {
      post(where: { slug: $slug }) {
        ${postFields}
        availableAt
        text { html }
      }
    }`,
    { slug },
  );
  return data?.post ?? null;
});

export async function getSessions(): Promise<Session[]> {
  const data = await hygraphFetch<{ sessions: Session[] }>(
    `query GetSessions { sessions(first: 100) { ${sessionFields} } }`,
  );
  return data?.sessions ?? [];
}

export async function getPostsBySession(slug: string, first: number, skip = 0): Promise<PostSummary[]> {
  const data = await hygraphFetch<{ posts: PostSummary[] }>(
    `query BySession($slug: [String], $first: Int, $skip: Int) {
      posts(where: { sessions_some: { slug_in: $slug } }, orderBy: availableAt_DESC, first: $first, skip: $skip) {
        ${postFields}
      }
    }`,
    { slug: [slug], first, skip },
  );
  return data?.posts ?? [];
}

export async function getAllPostSlugs(): Promise<string[]> {
  const first = 100;
  const slugs = new Set<string>();
  for (let skip = 0; ; skip += first) {
    const data = await hygraphFetch<{ posts: { slug: string }[] }>(
      `query GetAllPostSlugs($first: Int, $skip: Int) {
        posts(orderBy: id_ASC, first: $first, skip: $skip) { slug }
      }`,
      { first, skip },
    );
    if (!data?.posts) return [...slugs];

    const previousCount = slugs.size;
    for (const { slug } of data.posts) slugs.add(slug);
    if (data.posts.length < first || slugs.size === previousCount) return [...slugs];
  }
}
