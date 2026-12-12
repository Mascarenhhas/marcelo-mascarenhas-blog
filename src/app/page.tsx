import Link from "next/link";
import { ArrowUpRight, BookOpen, Music } from "lucide-react";
import { getAllPosts } from "@/lib/posts";

export default function HomePage() {
  const posts = getAllPosts();
  const [featuredPost, ...otherPosts] = posts;

  return (
    <div>
      {/* Hero Editorial minimalista com foto */}
      <section className="mb-14 border-b border-[#E5E2DC] pb-12 dark:border-[#2C2B29]">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_180px]">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1E3A8A]/20 bg-[#1E3A8A]/5 px-3 py-1 text-xs font-semibold text-[#1E3A8A] dark:border-[#60A5FA]/25 dark:bg-[#60A5FA]/10 dark:text-[#60A5FA]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Caderno pessoal sem gavetas</span>
            </div>

            <h1 className="font-serif text-3xl font-medium leading-[1.28] tracking-tight text-[#1C1B1A] sm:text-[38px] dark:text-[#EFECE6]">
              Meu nome é Marcelo Mascarenhas, sou um{" "}
              <span className="underline decoration-[#1E3A8A]/35 decoration-2 underline-offset-4 dark:decoration-[#60A5FA]/40">
                iraraense-soteropolitano
              </span>
              , formado em contabilidade e um leitor (quase) contumaz.
            </h1>
          </div>

          <figure className="w-fit md:justify-self-end">
            <div className="h-44 w-44 overflow-hidden rounded-2xl border border-[#E5E2DC] bg-[#F3F1EC] p-1 shadow-sm dark:border-[#2C2B29] dark:bg-[#1D1D1B]">
              <img
                src="/perfil.jpg"
                alt="Marcelo Mascarenhas junto ao Bondinho da Leitura à noite"
                className="h-full w-full rounded-xl object-cover object-[62%_72%]"
              />
            </div>
            <figcaption className="mt-2 text-[11px] text-[#5C5852] dark:text-[#A39E93]">
              Bondinho da leitura
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Publicação em Destaque (a mais recente) */}
      {featuredPost && (
        <section className="mb-14">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#1E3A8A] dark:text-[#60A5FA]">
              Publicação mais recente
            </span>
          </div>

          <Link
            href={`/posts/${featuredPost.slug}`}
            className="group block rounded-2xl border border-[#E5E2DC] bg-[#F3F1EC] p-7 transition-all hover:-translate-y-0.5 hover:border-[#1E3A8A]/50 hover:shadow-lg hover:shadow-[#1E3A8A]/5 sm:p-10 dark:border-[#2C2B29] dark:bg-[#1D1D1B] dark:hover:border-[#60A5FA]/50"
          >
            <div className="mb-4 flex flex-wrap items-center gap-3 text-xs">
              <span className="rounded-md bg-[#1E3A8A] px-2.5 py-1 font-semibold text-white dark:bg-[#60A5FA] dark:text-[#141413]">
                {featuredPost.tag}
              </span>
              <time
                dateTime={featuredPost.date}
                className="font-medium text-[#5C5852] dark:text-[#A39E93]"
              >
                {featuredPost.date}
              </time>
              {featuredPost.spotifyId && (
                <span className="inline-flex items-center gap-1 font-medium text-[#1E3A8A] dark:text-[#60A5FA]">
                  <Music className="h-3.5 w-3.5" />
                  Com trilha no Spotify
                </span>
              )}
            </div>

            <h2 className="font-serif text-2xl font-semibold leading-snug text-[#1C1B1A] transition-colors group-hover:text-[#1E3A8A] sm:text-3xl dark:text-[#EFECE6] dark:group-hover:text-[#60A5FA]">
              {featuredPost.title}
            </h2>

            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#4A4742] dark:text-[#C4BFB6]">
              {featuredPost.excerpt}
            </p>

            <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] dark:text-[#60A5FA]">
              <span>Ler texto completo</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </Link>
        </section>
      )}

      {/* Demais textos em grade de 2 colunas */}
      {otherPosts.length > 0 && (
        <section>
          <div className="mb-6 flex items-center gap-4">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#5C5852] dark:text-[#A39E93]">
              Arquivo &amp; Outras Leituras
            </span>
            <div className="h-px flex-1 bg-[#E5E2DC] dark:bg-[#2C2B29]" />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {otherPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/posts/${post.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-[#E5E2DC] bg-transparent p-6 transition-all hover:border-[#1E3A8A]/50 hover:bg-[#F3F1EC]/60 dark:border-[#2C2B29] dark:hover:border-[#60A5FA]/50 dark:hover:bg-[#1D1D1B]/60"
              >
                <div>
                  <div className="mb-3 flex items-center gap-2.5 text-xs">
                    <span className="rounded bg-[#1E3A8A]/10 px-2 py-0.5 font-semibold text-[#1E3A8A] dark:bg-[#60A5FA]/15 dark:text-[#60A5FA]">
                      {post.tag}
                    </span>
                    <time
                      dateTime={post.date}
                      className="text-[#5C5852] dark:text-[#A39E93]"
                    >
                      {post.date}
                    </time>
                  </div>

                  <h3 className="font-serif text-xl font-semibold leading-snug text-[#1C1B1A] transition-colors group-hover:text-[#1E3A8A] dark:text-[#EFECE6] dark:group-hover:text-[#60A5FA]">
                    {post.title}
                  </h3>

                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#4A4742] dark:text-[#C4BFB6]">
                    {post.excerpt}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] dark:text-[#60A5FA]">
                  Abrir leitura
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}