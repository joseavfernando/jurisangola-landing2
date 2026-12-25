"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { Plus, Pencil, Eye, EyeOff } from "lucide-react";

type Book = {
  id: string;
  title: string;
  author: string | null;
  is_published: boolean;
  published_year: number | null;
  created_at: string;
  book_categories: { name: string } | null;
};

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBooks = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("books")
      .select("*, book_categories(name)")
      .order("created_at", { ascending: false });

    if (!error) {
      setBooks(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const togglePublished = async (id: string, currentStatus: boolean) => {
    const { error } = await supabase
      .from("books")
      .update({ is_published: !currentStatus })
      .eq("id", id);

    if (!error) {
      setBooks((prev) =>
        prev.map((book) =>
          book.id === id ? { ...book, is_published: !currentStatus } : book
        )
      );
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6 lg:mb-8">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#0A2540]">Biblioteca</h1>
          <p className="text-gray-500 text-sm mt-1">
            Gere os livros e materiais jurídicos
          </p>
        </div>

        <Link
          href="/admin/books/new"
          className="inline-flex items-center justify-center gap-2 bg-[#C9A227] text-[#0A2540] px-4 py-2.5 rounded-lg font-semibold text-sm hover:bg-[#b8911f] transition"
        >
          <Plus size={18} />
          Novo Livro
        </Link>
      </div>

      {loading ? (
        <p className="text-gray-600">A carregar livros...</p>
      ) : books.length === 0 ? (
        <div className="bg-white rounded-xl p-8 sm:p-12 text-center border border-gray-100">
          <p className="text-gray-500 mb-4">Ainda não existem livros.</p>
          <Link
            href="/admin/books/new"
            className="inline-flex items-center gap-2 text-[#0A2540] font-medium hover:underline"
          >
            <Plus size={16} />
            Adicionar o primeiro livro
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-4 sm:px-6 py-4 text-sm font-semibold text-gray-600">Título</th>
                <th className="px-4 sm:px-6 py-4 text-sm font-semibold text-gray-600 hidden md:table-cell">Autor</th>
                <th className="px-4 sm:px-6 py-4 text-sm font-semibold text-gray-600 hidden lg:table-cell">Categoria</th>
                <th className="px-4 sm:px-6 py-4 text-sm font-semibold text-gray-600">Estado</th>
                <th className="px-4 sm:px-6 py-4 text-sm font-semibold text-gray-600 text-right">Acções</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {books.map((book) => (
                <tr key={book.id} className="hover:bg-gray-50 transition">
                  <td className="px-4 sm:px-6 py-4">
                    <p className="font-medium text-[#0A2540] break-words">{book.title}</p>
                    {book.published_year && (
                      <p className="text-xs text-gray-400">{book.published_year}</p>
                    )}
                  </td>
                  <td className="px-4 sm:px-6 py-4 text-sm text-gray-600 hidden md:table-cell">
                    {book.author || "—"}
                  </td>
                  <td className="px-4 sm:px-6 py-4 text-sm text-gray-600 hidden lg:table-cell">
                    {book.book_categories?.name || "—"}
                  </td>
                  <td className="px-4 sm:px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        book.is_published
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {book.is_published ? "Publicado" : "Rascunho"}
                    </span>
                  </td>
                  <td className="px-4 sm:px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => togglePublished(book.id, book.is_published)}
                        className="p-2 text-gray-500 hover:text-[#0A2540] hover:bg-gray-100 rounded-lg transition"
                        title={book.is_published ? "Despublicar" : "Publicar"}
                      >
                        {book.is_published ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                      <Link
                        href={`/admin/books/${book.id}`}
                        className="p-2 text-gray-500 hover:text-[#0A2540] hover:bg-gray-100 rounded-lg transition"
                        title="Editar"
                      >
                        <Pencil size={16} />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}