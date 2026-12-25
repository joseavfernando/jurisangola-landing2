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

  if (error || !data) return null;
  return data;
}

async function getActivityImages(activityId: string) {
  const { data } = await supabase
    .from("activity_images")
    .select("*")
    .eq("activity_id", activityId)
    .order("created_at", { ascending: true });

  return data || [];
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

  const images = await getActivityImages(id);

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
            {/* Capa */}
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
                <div className="mb-10">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {activity.description}
                  </p>
                </div>
              )}

              {/* Galeria */}
              {images.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold text-[#0A2540] mb-4">
                    Galeria
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {images.map((img) => (
                      <a
                        key={img.id}
                        href={img.image_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block overflow-hidden rounded-xl border border-gray-100 hover:opacity-90 transition"
                      >
                        <img
                          src={img.image_url}
                          alt={img.caption || activity.title}
                          className="w-full h-36 md:h-44 object-cover"
                        />
                      </a>
                    ))}
                  </div>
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