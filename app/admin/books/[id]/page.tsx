"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { ArrowLeft, Trash2, Upload, FileText, Image as ImageIcon } from "lucide-react";

type Category = {
  id: string;
  name: string;
};

export default function EditBookPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    description: "",
    category_id: "",
    published_year: "",
    is_published: false,
    file_url: "",
    cover_url: "",
  });

  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const [bookRes, catRes] = await Promise.all([
        supabase.from("books").select("*").eq("id", id).single(),
        supabase.from("book_categories").select("id, name").order("name"),
      ]);

      if (bookRes.error || !bookRes.data) {
        setError("Livro não encontrado.");
        setLoading(false);
        return;
      }

      const book = bookRes.data;
      setFormData({
        title: book.title || "",
        author: book.author || "",
        description: book.description || "",
        category_id: book.category_id || "",
        published_year: book.published_year?.toString() || "",
        is_published: book.is_published || false,
        file_url: book.file_url || "",
        cover_url: book.cover_url || "",
      });

      setCategories(catRes.data || []);
      setLoading(false);
    };

    fetchData();
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const uploadFile = async (file: File, folder: string) => {
    const fileExt = file.name.split(".").pop();
    const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;

    const { error } = await supabase.storage.from("books").upload(fileName, file);
    if (error) throw error;

    const { data } = supabase.storage.from("books").getPublicUrl(fileName);
    return data.publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      let fileUrl = formData.file_url;
      let coverUrl = formData.cover_url;

      if (pdfFile) {
        fileUrl = await uploadFile(pdfFile, "files");
      }
      if (coverFile) {
        coverUrl = await uploadFile(coverFile, "covers");
      }

      const { error } = await supabase
        .from("books")
        .update({
          title: formData.title,
          author: formData.author || null,
          description: formData.description || null,
          category_id: formData.category_id || null,
          published_year: formData.published_year
            ? parseInt(formData.published_year)
            : null,
          file_url: fileUrl || null,
          cover_url: coverUrl || null,
          is_published: formData.is_published,
        })
        .eq("id", id);

      if (error) throw error;
      router.push("/admin/books");
    } catch (err) {
      console.error(err);
      setError("Erro ao actualizar o livro.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    const confirmDelete = confirm(
      "Tens a certeza que queres apagar este livro? Esta acção não pode ser desfeita."
    );
    if (!confirmDelete) return;

    const { error } = await supabase.from("books").delete().eq("id", id);
    if (error) {
      setError("Erro ao apagar o livro.");
      return;
    }
    router.push("/admin/books");
  };

  if (loading) {
    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <p className="text-gray-600">A carregar livro...</p>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-3xl">
      <div className="mb-6 lg:mb-8">
        <Link
          href="/admin/books"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#0A2540] mb-4 transition"
        >
          <ArrowLeft size={16} />
          Voltar à biblioteca
        </Link>
        <h1 className="text-xl sm:text-2xl font-bold text-[#0A2540]">Editar Livro</h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 p-4 sm:p-6 space-y-5 sm:space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Título *</label>
          <input
            type="text"
            name="title"
            required
            value={formData.title}
            onChange={handleChange}
            className="w-full min-w-0 px-4 py-3 text-base rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Autor</label>
          <input
            type="text"
            name="author"
            value={formData.author}
            onChange={handleChange}
            className="w-full min-w-0 px-4 py-3 text-base rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Descrição</label>
          <textarea
            name="description"
            rows={4}
            value={formData.description}
            onChange={handleChange}
            className="w-full min-w-0 px-4 py-3 text-base rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9A227] resize-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Categoria</label>
            <select
              name="category_id"
              value={formData.category_id}
              onChange={handleChange}
              className="w-full min-w-0 px-4 py-3 text-base rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
            >
              <option value="">Seleccionar categoria</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Ano de Publicação</label>
            <input
              type="number"
              name="published_year"
              value={formData.published_year}
              onChange={handleChange}
              className="w-full min-w-0 px-4 py-3 text-base rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
            />
          </div>
        </div>

        {/* PDF actual + novo upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Ficheiro PDF</label>
          {formData.file_url && !pdfFile && (
            <p className="text-sm text-gray-500 mb-2">
              Ficheiro actual:{" "}
              <a href={formData.file_url} target="_blank" className="text-[#C9A227] hover:underline">
                Ver PDF
              </a>
            </p>
          )}
          <label className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-[#C9A227] transition">
            <div className="flex flex-col items-center justify-center">
              <FileText className="w-7 h-7 text-gray-400 mb-1" />
              <p className="text-sm text-gray-500 text-center px-4 break-all">
                {pdfFile ? pdfFile.name : "Clica para substituir o PDF"}
              </p>
            </div>
            <input
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
            />
          </label>
        </div>

        {/* Capa actual + novo upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Capa</label>
          {formData.cover_url && !coverFile && (
            <img
              src={formData.cover_url}
              alt="Capa actual"
              className="w-24 h-32 object-cover rounded-lg mb-2 border"
            />
          )}
          <label className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-[#C9A227] transition">
            <div className="flex flex-col items-center justify-center">
              <ImageIcon className="w-7 h-7 text-gray-400 mb-1" />
              <p className="text-sm text-gray-500 text-center px-4 break-all">
                {coverFile ? coverFile.name : "Clica para substituir a capa"}
              </p>
            </div>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => setCoverFile(e.target.files?.[0] || null)}
            />
          </label>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            name="is_published"
            id="is_published"
            checked={formData.is_published}
            onChange={handleChange}
            className="w-4 h-4 rounded border-gray-300 text-[#C9A227] focus:ring-[#C9A227]"
          />
          <label htmlFor="is_published" className="text-sm text-gray-700">
            Publicado
          </label>
        </div>

        {error && (
          <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">{error}</div>
        )}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pt-4">
          <div className="flex flex-col-reverse sm:flex-row sm:items-center gap-3 sm:gap-4">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#0A2540] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#0A2540]/90 transition disabled:opacity-60"
            >
              <Upload size={18} />
              {saving ? "A guardar..." : "Guardar Alterações"}
            </button>
            <Link href="/admin/books" className="text-gray-500 hover:text-gray-700 text-sm font-medium text-center sm:text-left py-2 sm:py-0">
              Cancelar
            </Link>
          </div>

          <button
            type="button"
            onClick={handleDelete}
            className="inline-flex items-center justify-center sm:justify-start gap-2 text-red-600 py-2 sm:py-0 hover:text-red-700 text-sm font-medium"
          >
            <Trash2 size={16} />
            Apagar
          </button>
        </div>
      </form>
    </div>
  );
}