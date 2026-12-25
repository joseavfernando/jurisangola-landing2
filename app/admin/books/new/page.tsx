"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { ArrowLeft, Upload, FileText, Image as ImageIcon } from "lucide-react";

type Category = {
  id: string;
  name: string;
};

export default function NewBookPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    description: "",
    category_id: "",
    published_year: "",
    is_published: false,
  });

  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      const { data } = await supabase
        .from("book_categories")
        .select("id, name")
        .order("name");
      setCategories(data || []);
    };
    fetchCategories();
  }, []);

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

    const { error } = await supabase.storage
      .from("books")
      .upload(fileName, file);

    if (error) throw error;

    const { data } = supabase.storage.from("books").getPublicUrl(fileName);
    return data.publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (!pdfFile) {
        setError("É obrigatório enviar o ficheiro PDF do livro.");
        setLoading(false);
        return;
      }

      // Upload do PDF
      const fileUrl = await uploadFile(pdfFile, "files");

      // Upload da capa (se existir)
      let coverUrl = null;
      if (coverFile) {
        coverUrl = await uploadFile(coverFile, "covers");
      }

      const {
        data: { user },
      } = await supabase.auth.getUser();

      const { error: insertError } = await supabase.from("books").insert([
        {
          title: formData.title,
          author: formData.author || null,
          description: formData.description || null,
          category_id: formData.category_id || null,
          published_year: formData.published_year
            ? parseInt(formData.published_year)
            : null,
          file_url: fileUrl,
          cover_url: coverUrl,
          is_published: formData.is_published,
          uploaded_by: user?.id || null,
        },
      ]);

      if (insertError) throw insertError;

      router.push("/admin/books");
    } catch (err) {
      console.error(err);
      setError("Erro ao criar o livro. Verifica os ficheiros e tenta novamente.");
    } finally {
      setLoading(false);
    }
  };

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
        <h1 className="text-xl sm:text-2xl font-bold text-[#0A2540]">Novo Livro</h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 p-4 sm:p-6 space-y-5 sm:space-y-6">
        
        {/* Título */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Título *</label>
          <input
            type="text"
            name="title"
            required
            value={formData.title}
            onChange={handleChange}
            className="w-full min-w-0 px-4 py-3 text-base rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
            placeholder="Nome do livro ou material"
          />
        </div>

        {/* Autor */}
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

        {/* Descrição */}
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

        {/* Categoria + Ano */}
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
              placeholder="Ex: 2023"
            />
          </div>
        </div>

        {/* Upload do PDF */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Ficheiro PDF *
          </label>
          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-[#C9A227] transition">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <FileText className="w-8 h-8 text-gray-400 mb-2" />
              <p className="text-sm text-gray-500 text-center px-4 break-all">
                {pdfFile ? pdfFile.name : "Clica para seleccionar o PDF"}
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

        {/* Upload da Capa */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Capa (opcional)
          </label>
          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-[#C9A227] transition">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <ImageIcon className="w-8 h-8 text-gray-400 mb-2" />
              <p className="text-sm text-gray-500 text-center px-4 break-all">
                {coverFile ? coverFile.name : "Clica para seleccionar a imagem da capa"}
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

        {/* Publicar */}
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
            Publicar imediatamente
          </label>
        </div>

        {error && (
          <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">{error}</div>
        )}

        <div className="flex flex-col-reverse sm:flex-row sm:items-center gap-3 sm:gap-4 pt-4">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#0A2540] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#0A2540]/90 transition disabled:opacity-60"
          >
            <Upload size={18} />
            {loading ? "A enviar..." : "Adicionar Livro"}
          </button>
          <Link href="/admin/books" className="text-gray-500 hover:text-gray-700 text-sm font-medium text-center sm:text-left py-2 sm:py-0">
            Cancelar
          </Link>
        </div>
      </form>
    </div>
  );
}