export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-svh flex items-center justify-center bg-[#0A2540] pt-24 pb-16 md:pt-20 md:pb-0"
    >
      {/* Background decorativo sutil */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#C9A227]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#C9A227]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 text-[#C9A227] text-xs sm:text-sm font-medium px-3 sm:px-4 py-1.5 rounded-full mb-8">
          <span className="w-2 h-2 bg-[#C9A227] rounded-full"></span>
          Ecossistema de Educação Jurídica
        </div>

        {/* Título */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
          Júris<span className="text-[#C9A227]">Angola</span>
        </h1>

        {/* Slogan */}
        <p className="text-xl sm:text-2xl md:text-3xl text-white/90 font-medium mb-6">
          O Direito Angolano ao alcance de todos
        </p>

        {/* Texto de apoio */}
        <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
          Um ecossistema criado por estudantes de Direito com o objectivo de democratizar 
          o conhecimento jurídico em Angola, através de educação, tecnologia e partilha 
          de conteúdo de qualidade.
        </p>

        {/* Botões */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#sobre"
            className="w-full sm:w-auto bg-[#C9A227] text-[#0A2540] px-8 py-3.5 rounded-lg font-semibold text-base hover:bg-[#b8911f] transition-colors"
          >
            Conhecer o Projeto
          </a>
          <a
            href="/doacoes"
            className="w-full sm:w-auto border-2 border-white/30 text-white px-8 py-3.5 rounded-lg font-semibold text-base hover:bg-white/10 transition-colors"
          >
            Apoiar o Projeto
          </a>
        </div>
      </div>
    </section>
  );
}