export default function About() {
  return (
    <section id="sobre" className="py-14 sm:py-20 md:py-28 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0A2540] mb-4">
            Quem Somos
          </h2>
          <div className="w-20 h-1.5 bg-[#C9A227] mx-auto rounded-full"></div>
        </div>

        <div className="max-w-3xl mx-auto text-center space-y-6">
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
            O <strong className="text-[#0A2540]">JúrisAngola</strong> é um
            ecossistema de educação e difusão jurídica nascido da vontade de um
            grupo de estudantes de Direito em tornar o conhecimento jurídico mais
            acessível a todos os angolanos.
          </p>

          <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
            Acreditamos que o Direito só cumpre verdadeiramente a sua função
            quando chega às pessoas. Por isso, unimos palestras, conteúdos
            digitais, uma biblioteca e uma plataforma tecnológica para criar um
            espaço completo de aprendizagem e partilha.
          </p>

          <div className="bg-[#F5F7FA] rounded-2xl p-6 sm:p-8 mt-10">
            <h3 className="text-xl font-semibold text-[#0A2540] mb-3">
              Nossa Missão
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Democratizar o acesso ao conhecimento jurídico angolano e
              internacional, através da educação, da tecnologia e da partilha de
              conteúdo de qualidade.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}