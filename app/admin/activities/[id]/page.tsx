"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { ArrowLeft, Trash2, Upload, Image as ImageIcon } from "lucide-react";

export default function EditActivityPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [coverFile, setCoverFile] = useState<File | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    start_date: "",
    end_date: "",
    is_published: false,
    cover_image: "",
  });

  useEffect(() => {
    const fetchActivity = async () => {
      const { data, error } = await supabase
        .from("activities")
        .select("*")
        .eq("id", id)
        .single();

      if (error || !data) {
        setError("Actividade não encontrada.");
        setLoading(false);
        return;
      }

      const formatForInput = (date: string | null) => {
        if (!date) return "";
        const d = new Date(date);
        const offset = d.getTimezoneOffset();
        const localDate = new Date(d.getTime() - offset * 60 * 1000);
        return localDate.toISOString().slice(0, 16);
      };

      setFormData({
        title: data.title || "",
        description: data.description || "",
        location: data.location || "",
        start_date: formatForInput(data.start_date),
        end_date: formatForInput(data.end_date),
        is_published: data.is_published || false,
        cover_image: data.cover_image || "",
      });
      setLoading(false);
    };

    fetchActivity();
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const uploadCover = async (file: File) => {
    const fileExt = file.name.split(".").pop();
    const fileName = `covers/${Date.now()}-${Math.random()
      .toString(36)
      .substring(2)}.${fileExt}`;

    const { error } = await supabase.storage
      .from("activities")
      .upload(fileName, file);

    if (error) throw error;

    const { data } = supabase.storage
      .from("activities")
      .getPublicUrl(fileName);

    return data.publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      let coverUrl = formData.cover_image;

      if (coverFile) {
        coverUrl = await uploadCover(coverFile);
      }

      const { error } = await supabase
        .from("activities")
        .update({
          title: formData.title,
          description: formData.description || null,
          location: formData.location || null,
          start_date: formData.start_date,
          end_date: formData.end_date || null,
          cover_image: coverUrl || null,
          is_published: formData.is_published,
        })
        .eq("id", id);

      if (error) throw error;

      router.push("/admin/activities");
    } catch (err) {
      console.error(err);
      setError("Erro ao actualizar a actividade.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    const confirmDelete = confirm(
      "Tens a certeza que queres apagar esta actividade? Esta acção não pode ser desfeita."
    );
    if (!confirmDelete) return;

    const { error } = await supabase.from("activities").delete().eq("id", id);

    if (error) {
      setError("Erro ao apagar a actividade.");
      return;
    }

    router.push("/admin/activities");
  };

  if (loading) {
    return (
      <div className="p-8">
        <p className="text-gray-600">A carregar actividade...</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-3xl">
      <div className="mb-8">
        <Link
          href="/admin/activities"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#0A2540] mb-4 transition"
        >
          <ArrowLeft size={16} />
          Voltar às actividades
        </Link>
        <h1 className="text-2xl font-bold text-[#0A2540]">Editar Actividade</h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl border border-gray-100 p-6 space-y-6"
      >
        {/* Título */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Título *
          </label>
          <input
            type="text"
            name="title"
            required
            value={formData.title}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
          />
        </div>

        {/* Descrição */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Descrição
          </label>
          <textarea
            name="description"
            rows={4}
            value={formData.description}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent resize-none"
          />
        </div>

        {/* Local */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Local
          </label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
          />
        </div>

        {/* Datas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Data e Hora de Início *
            </label>
            <input
              type="datetime-local"
              name="start_date"
              required
              value={formData.start_date}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Data e Hora de Fim
            </label>
            <input
              type="datetime-local"
              name="end_date"
              value={formData.end_date}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent"
            />
          </div>
        </div>

        {/* Imagem de Capa */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Imagem de Capa
          </label>

          {formData.cover_image && !coverFile && (
            <div className="mb-3">
              <img
                src={formData.cover_image}
                alt="Capa actual"
                className="w-full max-w-xs h-40 object-cover rounded-lg border"
              />
            </div>
          )}

          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-[#C9A227] transition">
            <div className="flex flex-col items-center justify-center">
              <ImageIcon className="w-7 h-7 text-gray-400 mb-1" />
              <p className="text-sm text-gray-500">
                {coverFile
                  ? coverFile.name
                  : "Clica para substituir a imagem de capa"}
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
            Publicada
          </label>
        </div>

        {error && (
          <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">
            {error}
          </div>
        )}

        {/* Botões */}
        <div className="flex items-center justify-between pt-4">
          <div className="flex items-center gap-4">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 bg-[#0A2540] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#0A2540]/90 transition disabled:opacity-60"
            >
              <Upload size={18} />
              {saving ? "A guardar..." : "Guardar Alterações"}
            </button>

            <Link
              href="/admin/activities"
              className="text-gray-500 hover:text-gray-700 text-sm font-medium"
            >
              Cancelar
            </Link>
          </div>

          <button
            type="button"
            onClick={handleDelete}
            className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 text-sm font-medium"
          >
            <Trash2 size={16} />
            Apagar
          </button>
        </div>
      </form>
    </div>
  );
}