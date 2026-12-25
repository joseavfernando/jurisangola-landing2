export default function Donate() {
  return (
    <section id="doacoes" className="py-14 sm:py-20 md:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0A2540] mb-4">
          Apoie o JúrisAngola
        </h2>
        <div className="w-20 h-1.5 bg-[#C9A227] mx-auto rounded-full mb-8"></div>

        <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6 max-w-2xl mx-auto">
          O JúrisAngola é um projecto independente. As suas doações ajudam-nos a
          realizar mais palestras, produzir conteúdos de qualidade, desenvolver a
          plataforma digital e manter as actividades do ecossistema.
        </p>

        <ul className="text-left max-w-md mx-auto mb-10 space-y-3 text-gray-700">
          <li className="flex items-start gap-3">
            <span className="text-[#C9A227] font-bold">•</span>
            Realizar mais palestras
          </li>
          <li className="flex items-start gap-3">
            <span className="text-[#C9A227] font-bold">•</span>
            Produzir conteúdos de qualidade
          </li>
          <li className="flex items-start gap-3">
            <span className="text-[#C9A227] font-bold">•</span>
            Desenvolver a plataforma digital
          </li>
          <li className="flex items-start gap-3">
            <span className="text-[#C9A227] font-bold">•</span>
            Manter a biblioteca e as actividades
          </li>
        </ul>

        <a
          href="#contacto"
          className="block sm:inline-block text-center bg-[#C9A227] text-[#0A2540] px-8 py-3.5 rounded-lg font-semibold hover:bg-[#b8911f] transition-colors"
        >
          Quero Apoiar o Projeto
        </a>
      </div>
    </section>
  );
}