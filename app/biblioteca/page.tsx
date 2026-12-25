import Link from "next/link";
import { supabase } from "@/lib/supabase";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Download, BookOpen } from "lucide-react";

async function getBooks() {
  const { data, error } = await supabase
    .from("books")
    .select("*, book_categories(name)")
    .eq("is_published", true)
    .order("title");

  if (error) {
    console.error(error);
    return [];
  }
  return data || [];
}

async function getCategories() {
  const { data } = await supabase
    .from("book_categories")
    .select("id, name")
    .order("name");
  return data || [];
}

export default async function BibliotecaPage() {
  const [books, categories] = await Promise.all([getBooks(), getCategories()]);

  return (
    <>
      <Header />

      <main className="pt-16 md:pt-20 min-h-screen bg-[#F5F7FA]">
        {/* Hero */}
        <section className="bg-[#0A2540] py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              Biblioteca Digital
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto">
              Materiais e livros sobre Direito Angolano e Internacional ao teu alcance.
            </p>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 py-10 sm:py-16">
          {books.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 sm:p-12 text-center">
              <BookOpen className="mx-auto text-gray-300 mb-4" size={48} />
              <p className="text-gray-500">Ainda não existem livros publicados.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {books.map((book) => (
                <div
                  key={book.id}
                  className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition flex flex-col"
                >
                  {/* Capa */}
                  <div className="h-40 sm:h-48 bg-gray-100 flex items-center justify-center overflow-hidden">
                    {book.cover_url ? (
                      <img
                        src={book.cover_url}
                        alt={book.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <BookOpen className="text-gray-300" size={48} />
                    )}
                  </div>

                  {/* Conteúdo */}
                  <div className="p-5 flex flex-col flex-1">
                    {book.book_categories?.name && (
                      <span className="text-xs font-medium text-[#C9A227] mb-2">
                        {book.book_categories.name}
                      </span>
                    )}

                    <h2 className="text-lg font-semibold text-[#0A2540] mb-1 line-clamp-2">
                      {book.title}
                    </h2>

                    {book.author && (
                      <p className="text-sm text-gray-500 mb-2">{book.author}</p>
                    )}

                    {book.description && (
                      <p className="text-sm text-gray-600 line-clamp-2 mb-4 flex-1">
                        {book.description}
                      </p>
                    )}

                    {book.file_url && (
                      <a
                        href={book.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 mt-auto bg-[#0A2540] text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-[#0A2540]/90 transition"
                      >
                        <Download size={16} />
                        Descarregar
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}