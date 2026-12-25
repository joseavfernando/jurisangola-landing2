import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft, MapPin, Calendar } from "lucide-react";

async function getActivity(id: string) {
  const { data, error } = await supabase
    .from("activities")
    .select("*")
    .eq("id", id)
    .eq("is_published", true)
    .single();

  if (error || !data) {
    return null;
  }

  return data;
}

export default async function ActivityDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const activity = await getActivity(id);

  if (!activity) {
    notFound();
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("pt-AO", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <>
      <Header />

      <main className="pt-20 min-h-screen bg-[#F5F7FA]">
        <article className="max-w-4xl mx-auto px-4 py-16">
          <Link
            href="/actividades"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#0A2540] mb-8 transition"
          >
            <ArrowLeft size={16} />
            Voltar às actividades
          </Link>

          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            {/* Imagem de capa */}
            {activity.cover_image && (
              <div className="w-full h-64 md:h-80 overflow-hidden">
                <img
                  src={activity.cover_image}
                  alt={activity.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-8 md:p-10">
              <h1 className="text-3xl md:text-4xl font-bold text-[#0A2540] mb-6">
                {activity.title}
              </h1>

              <div className="flex flex-col sm:flex-row gap-4 mb-8 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-[#C9A227]" />
                  <span>{formatDate(activity.start_date)}</span>
                </div>

                {activity.location && (
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-[#C9A227]" />
                    <span>{activity.location}</span>
                  </div>
                )}
              </div>

              {activity.description && (
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {activity.description}
                  </p>
                </div>
              )}
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}