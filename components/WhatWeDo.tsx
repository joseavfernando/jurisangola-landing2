import { BookOpen, Users, MonitorPlay, Library, Network, GraduationCap } from "lucide-react";

const items = [
  {
    icon: GraduationCap,
    title: "Palestras e Formação",
    description:
      "Realizamos palestras e actividades formativas em escolas, centros e universidades sobre temas relevantes do Direito Angolano.",
  },
  {
    icon: MonitorPlay,
    title: "Conteúdo Digital",
    description:
      "Produzimos conteúdos educativos para YouTube, TikTok, Instagram e outras plataformas, de forma clara e acessível.",
  },
  {
    icon: Library,
    title: "Biblioteca Digital",
    description:
      "Estamos a construir uma biblioteca digital onde será possível consultar e, no futuro, publicar materiais jurídicos.",
  },
  {
    icon: BookOpen,
    title: "Plataforma Educativa",
    description:
      "Desenvolvemos uma plataforma digital que irá integrar todo o ecossistema, com diferentes níveis de acesso.",
  },
  {
    icon: Network,
    title: "Comunidade Jurídica",
    description:
      "Criamos um espaço de ligação entre estudantes, profissionais e cidadãos interessados no Direito.",
  },
  {
    icon: Users,
    title: "Apoio à Educação Jurídica",
    description:
      "Trabalhamos para aproximar o Direito da sociedade e contribuir para uma cidadania mais informada.",
  },
];

export default function WhatWeDo() {
  return (
    <section id="o-que-fazemos" className="py-14 sm:py-20 md:py-28 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0A2540] mb-4">
            O que Fazemos
          </h2>
          <div className="w-20 h-1.5 bg-[#C9A227] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
            >
              <div className="w-12 h-12 bg-[#0A2540]/10 rounded-xl flex items-center justify-center mb-5">
                <item.icon className="w-6 h-6 text-[#0A2540]" />
              </div>
              <h3 className="text-xl font-semibold text-[#0A2540] mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}