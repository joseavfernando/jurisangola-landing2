import Link from "next/link";
import { supabase } from "@/lib/supabase";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Calendar, MapPin } from "lucide-react";

async function getActivities() {
  const { data, error } = await supabase
    .from("activities")
    .select("*")
    .eq("is_published", true)
    .order("start_date", { ascending: false });

  if (error) {
    console.error(error);
    return [];
  }

  return data || [];
}

export default async function ActividadesPage() {
  const activities = await getActivities();

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("pt-AO", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <>
      <Header />

      <main className="pt-20 min-h-screen bg-[#F5F7FA]">
        {/* Hero */}
        <section className="bg-[#0A2540] py-16">
          <div className="max-w-5xl mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Actividades e Palestras
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto">
              Acompanhe as palestras e eventos do JúrisAngola em escolas, centros
              e universidades.
            </p>
          </div>
        </section>

        {/* Lista */}
        <section className="max-w-6xl mx-auto px-4 py-16">
          {activities.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center">
              <p className="text-gray-500">
                Ainda não existem actividades publicadas.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activities.map((activity) => (
                <Link
                  key={activity.id}
                  href={`/actividades/${activity.id}`}
                  className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition group flex flex-col"
                >
                  {/* Imagem de capa */}
                  <div className="h-48 bg-gray-100 overflow-hidden">
                    {activity.cover_image ? (
                      <img
                        src={activity.cover_image}
                        alt={activity.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#0A2540]/5">
                        <Calendar className="text-gray-300" size={40} />
                      </div>
                    )}
                  </div>

                  {/* Conteúdo */}
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 mb-3">
                      <span className="flex items-center gap-1 text-[#C9A227] font-medium">
                        <Calendar size={13} />
                        {formatDate(activity.start_date)}
                      </span>
                      {activity.location && (
                        <span className="flex items-center gap-1">
                          <MapPin size={13} />
                          {activity.location}
                        </span>
                      )}
                    </div>

                    <h2 className="text-lg font-semibold text-[#0A2540] group-hover:text-[#C9A227] transition mb-2 line-clamp-2">
                      {activity.title}
                    </h2>

                    {activity.description && (
                      <p className="text-sm text-gray-600 line-clamp-2 flex-1">
                        {activity.description}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}