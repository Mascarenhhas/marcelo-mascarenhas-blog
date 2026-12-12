import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { SpotifyBox } from "@/components/SpotifyBox";

interface PostPageProps {
  params: Promise<{ slug: string }> | { slug: string };
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function PostPage({ params }: PostPageProps) {
  const resolvedParams = await params;
  const post = getPostBySlug(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const paragraphs = post.content
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <article className="mx-auto max-w-[66ch]">
      <Link
        href="/"
        className="mb-10 inline-flex items-center gap-2 rounded-full border border-[#E5E2DC] bg-[#F3F1EC]/70 px-4 py-1.5 text-xs font-semibold text-[#1E3A8A] transition hover:border-[#1E3A8A] dark:border-[#2C2B29] dark:bg-[#1D1D1B] dark:text-[#60A5FA] dark:hover:border-[#60A5FA]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Voltar para a capa
      </Link>

      <header className="mb-10 border-b border-[#E5E2DC] pb-8 dark:border-[#2C2B29]">
        <div className="mb-4 flex items-center gap-3 text-xs">
          <span className="rounded-md bg-[#1E3A8A] px-2.5 py-1 font-semibold text-white dark:bg-[#60A5FA] dark:text-[#141413]">
            {post.tag}
          </span>
          <time
            dateTime={post.date}
            className="font-medium text-[#5C5852] dark:text-[#A39E93]"
          >
            {post.date}
          </time>
        </div>

        <h1 className="font-serif text-3xl font-bold leading-[1.22] tracking-tight text-[#1C1B1A] sm:text-[38px] dark:text-[#EFECE6]">
          {post.title}
        </h1>

        {post.excerpt && (
          <p className="mt-4 font-serif text-lg italic leading-relaxed text-[#5C5852] dark:text-[#A39E93]">
            {post.excerpt}
          </p>
        )}
      </header>

      {post.spotifyId && <SpotifyBox trackId={post.spotifyId} />}

      <div className="space-y-6 font-serif text-lg leading-[1.85] text-[#1C1B1A] dark:text-[#EFECE6]">
        {paragraphs.length > 0 ? (
          paragraphs.map((block, index) => {
            if (block.startsWith(">")) {
              return (
                <blockquote
                  key={index}
                  className="rounded-r-lg border-l-4 border-l-[#1E3A8A] bg-[#F3F1EC]/70 py-2 pl-4 pr-4 italic text-[#4A4742] dark:border-l-[#60A5FA] dark:bg-[#1D1D1B]/70 dark:text-[#C4BFB6]"
                >
                  {block.replace(/^>\s*/, "")}
                </blockquote>
              );
            }

            if (index === 0) {
              return (
                <p
                  key={index}
                  className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-[#1E3A8A] dark:first-letter:text-[#60A5FA]"
                >
                  <MDXRemote source={block} />
                </p>
              );
            }

            return (
              <p key={index}>
                <MDXRemote source={block} />
              </p>
            );
          })
        ) : (
          <MDXRemote source={post.content} />
        )}
      </div>

      {/* Assinatura ao final da leitura */}
      <div className="mt-14 flex items-center gap-4 rounded-xl border border-[#E5E2DC] bg-[#F3F1EC]/70 p-4 dark:border-[#2C2B29] dark:bg-[#1D1D1B]">
        <img
          src="/perfil.jpg"
          alt="Marcelo Mascarenhas"
          className="h-12 w-12 shrink-0 rounded-xl object-cover object-[62%_72%]"
        />
        <div>
          <p className="font-serif text-sm font-bold text-[#1C1B1A] dark:text-[#EFECE6]">
            Escrito por Marcelo Mascarenhas
          </p>
          <p className="mt-0.5 text-xs text-[#5C5852] dark:text-[#A39E93]">
            Iraraense-soteropolitano, contador e leitor (quase) contumaz.
          </p>
        </div>
      </div>
    </article>
  );
}