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

      <main className="pt-16 md:pt-20 min-h-screen bg-[#F5F7FA]">
        <article className="max-w-3xl mx-auto px-4 py-10 sm:py-16">
          <Link
            href="/actividades"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#0A2540] mb-8 transition"
          >
            <ArrowLeft size={16} />
            Voltar às actividades
          </Link>

          <div className="bg-white rounded-2xl p-5 sm:p-8 md:p-10 border border-gray-100">
            <h1 className="text-2xl sm:text-3xl md:text-4xl break-words font-bold text-[#0A2540] mb-6">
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
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap break-words">
                  {activity.description}
                </p>
              </div>
            )}
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}