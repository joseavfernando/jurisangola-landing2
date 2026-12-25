import Link from "next/link";
import { supabase } from "@/lib/supabase";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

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

      <main className="pt-16 md:pt-20 min-h-screen bg-[#F5F7FA]">
        {/* Hero */}
        <section className="bg-[#0A2540] py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              Actividades e Palestras
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto">
              Acompanhe as palestras e eventos do JúrisAngola em escolas, centros
              e universidades.
            </p>
          </div>
        </section>

        {/* Lista */}
        <section className="max-w-5xl mx-auto px-4 py-10 sm:py-16">
          {activities.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 sm:p-12 text-center">
              <p className="text-gray-500">
                Ainda não existem actividades publicadas.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activities.map((activity) => (
                <Link
                  key={activity.id}
                  href={`/actividades/${activity.id}`}
                  className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 hover:shadow-md transition group"
                >
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#C9A227] font-medium mb-3">
                    <span>{formatDate(activity.start_date)}</span>
                    {activity.location && (
                      <>
                        <span className="text-gray-300">•</span>
                        <span className="text-gray-500">{activity.location}</span>
                      </>
                    )}
                  </div>

                  <h2 className="text-xl font-semibold text-[#0A2540] group-hover:text-[#C9A227] transition mb-3">
                    {activity.title}
                  </h2>

                  {activity.description && (
                    <p className="text-gray-600 text-sm line-clamp-3">
                      {activity.description}
                    </p>
                  )}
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