import Link from "next/link";
import livros from "../../../content/posts/content/biblioteca.json";

type Livro = {
  id: string;
  title: string;
  author: string;
  status: "Lendo agora" | "Lido" | "Quero ler" | string;
  rating?: string;
  note?: string;
};

export default function BibliotecaPage() {
  const lista = livros as Livro[];
  const lendoAgora = lista.filter((l) => l.status === "Lendo agora");
  const lidos = lista.filter((l) => l.status === "Lido");
  const queroLer = lista.filter((l) => l.status === "Quero ler");

  const renderSecao = (titulo: string, itens: Livro[]) => (
    <section className="mb-12">
      <h2 className="text-xs font-semibold tracking-widest uppercase text-[#1E3A8A] dark:text-[#60A5FA] border-b border-stone-200 dark:border-stone-800 pb-2 mb-6">
        {titulo} ({itens.length})
      </h2>
      {itens.length === 0 ? (
        <p className="text-sm text-stone-500 dark:text-stone-400 italic">
          Nenhum livro nesta estante no momento.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {itens.map((livro) => (
            <article
              key={livro.id}
              className="p-5 rounded-md border border-stone-200 bg-stone-50/60 dark:border-stone-800 dark:bg-stone-900/50"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100 leading-snug">
                  {livro.title}
                </h3>
                {livro.rating && livro.rating !== "—" && (
                  <span className="text-xs font-medium px-2 py-0.5 rounded bg-[#1E3A8A]/10 text-[#1E3A8A] dark:bg-[#60A5FA]/15 dark:text-[#60A5FA] shrink-0">
                    {livro.rating}
                  </span>
                )}
              </div>
              <p className="text-sm text-stone-600 dark:text-stone-400 mt-0.5">
                {livro.author}
              </p>
              {livro.note && (
                <p className="text-sm text-stone-700 dark:text-stone-300 mt-3 leading-relaxed">
                  {livro.note}
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <div className="mb-10">
        <Link
          href="/"
          className="text-sm text-[#1E3A8A] dark:text-[#60A5FA] hover:underline inline-block mb-4"
        >
          ← Voltar para o início
        </Link>
        <p className="text-xs font-semibold tracking-widest uppercase text-[#1E3A8A] dark:text-[#60A5FA] mb-2">
          Estante Pessoal
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-stone-900 dark:text-stone-100">
          Minhas Leituras
        </h1>
        <p className="text-stone-600 dark:text-stone-400 mt-2">
          Registro de leituras em andamento, livros concluídos e próximas escolhas.
        </p>
      </div>

      {renderSecao("Lendo agora", lendoAgora)}
      {renderSecao("Lidos", lidos)}
      {renderSecao("Quero ler", queroLer)}
    </main>
  );
}
