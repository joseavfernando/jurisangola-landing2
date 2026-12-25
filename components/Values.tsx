const values = [
  {
    title: "Acessibilidade",
    description: "O conhecimento jurídico deve chegar a todos.",
  },
  {
    title: "Rigor Científico",
    description: "Compromisso com a qualidade e a exactidão da informação.",
  },
  {
    title: "Transparência",
    description: "Actuamos de forma clara e responsável.",
  },
  {
    title: "Inclusão",
    description: "Valorizamos a diversidade e a participação de todos.",
  },
  {
    title: "Inovação",
    description: "Utilizamos a tecnologia para melhorar o acesso ao Direito.",
  },
];

export default function Values() {
  return (
    <section className="py-14 sm:py-20 md:py-28 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0A2540] mb-4">
            Nossos Valores
          </h2>
          <div className="w-20 h-1.5 bg-[#C9A227] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value) => (
            <div
              key={value.title}
              className="border border-gray-200 rounded-xl p-6 hover:border-[#C9A227] transition-colors"
            >
              <h3 className="text-lg font-semibold text-[#0A2540] mb-2">
                {value.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}