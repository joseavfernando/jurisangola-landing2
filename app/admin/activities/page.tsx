"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { Plus, Pencil, Eye, EyeOff } from "lucide-react";

type Activity = {
  id: string;
  title: string;
  description: string | null;
  location: string | null;
  start_date: string;
  end_date: string | null;
  cover_image: string | null;
  is_published: boolean;
  created_at: string;
};

export default function ActivitiesPage() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchActivities = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("activities")
      .select("*")
      .order("start_date", { ascending: false });

    if (error) {
      console.error(error);
    } else {
      setActivities(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  const togglePublished = async (id: string, currentStatus: boolean) => {
    const { error } = await supabase
      .from("activities")
      .update({ is_published: !currentStatus })
      .eq("id", id);

    if (!error) {
      setActivities((prev) =>
        prev.map((activity) =>
          activity.id === id
            ? { ...activity, is_published: !currentStatus }
            : activity
        )
      );
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("pt-AO", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6 lg:mb-8">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#0A2540]">Actividades</h1>
          <p className="text-gray-500 text-sm mt-1">
            Gere as palestras e eventos do JúrisAngola
          </p>
        </div>

        <Link
          href="/admin/activities/new"
          className="inline-flex items-center justify-center gap-2 bg-[#C9A227] text-[#0A2540] px-4 py-2.5 rounded-lg font-semibold text-sm hover:bg-[#b8911f] transition"
        >
          <Plus size={18} />
          Nova Actividade
        </Link>
      </div>

      {/* Lista */}
      {loading ? (
        <p className="text-gray-600">A carregar actividades...</p>
      ) : activities.length === 0 ? (
        <div className="bg-white rounded-xl p-8 sm:p-12 text-center border border-gray-100">
          <p className="text-gray-500 mb-4">Ainda não existem actividades.</p>
          <Link
            href="/admin/activities/new"
            className="inline-flex items-center gap-2 text-[#0A2540] font-medium hover:underline"
          >
            <Plus size={16} />
            Criar a primeira actividade
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-4 sm:px-6 py-4 text-sm font-semibold text-gray-600">
                  Título
                </th>
                <th className="px-4 sm:px-6 py-4 text-sm font-semibold text-gray-600 hidden md:table-cell">
                  Local
                </th>
                <th className="px-4 sm:px-6 py-4 text-sm font-semibold text-gray-600 hidden lg:table-cell">
                  Data
                </th>
                <th className="px-4 sm:px-6 py-4 text-sm font-semibold text-gray-600">
                  Estado
                </th>
                <th className="px-4 sm:px-6 py-4 text-sm font-semibold text-gray-600 text-right">
                  Acções
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {activities.map((activity) => (
                <tr key={activity.id} className="hover:bg-gray-50 transition">
                  <td className="px-4 sm:px-6 py-4">
                    <p className="font-medium text-[#0A2540] break-words">
                      {activity.title}
                    </p>
                  </td>
                  <td className="px-4 sm:px-6 py-4 text-sm text-gray-600 hidden md:table-cell">
                    {activity.location || "—"}
                  </td>
                  <td className="px-4 sm:px-6 py-4 text-sm text-gray-600 hidden lg:table-cell">
                    {formatDate(activity.start_date)}
                  </td>
                  <td className="px-4 sm:px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        activity.is_published
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {activity.is_published ? "Publicada" : "Rascunho"}
                    </span>
                  </td>
                  <td className="px-4 sm:px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() =>
                          togglePublished(activity.id, activity.is_published)
                        }
                        className="p-2 text-gray-500 hover:text-[#0A2540] hover:bg-gray-100 rounded-lg transition"
                        title={
                          activity.is_published ? "Despublicar" : "Publicar"
                        }
                      >
                        {activity.is_published ? (
                          <EyeOff size={16} />
                        ) : (
                          <Eye size={16} />
                        )}
                      </button>

                      <Link
                        href={`/admin/activities/${activity.id}`}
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