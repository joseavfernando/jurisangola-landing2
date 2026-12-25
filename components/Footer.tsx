export default function Footer() {
  return (
    <footer className="bg-[#0A2540] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <a href="#inicio" className="text-2xl font-bold">
              Júris<span className="text-[#C9A227]">Angola</span>
            </a>
            <p className="text-white/60 text-sm mt-2">
              O Direito Angolano ao alcance de todos
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <a href="#sobre" className="text-white/70 hover:text-[#C9A227] transition-colors">Sobre</a>
            <a href="#o-que-fazemos" className="text-white/70 hover:text-[#C9A227] transition-colors">O que Fazemos</a>
            <a href="#biblioteca" className="text-white/70 hover:text-[#C9A227] transition-colors">Biblioteca</a>
            <a href="/doacoes" className="text-white/70 hover:text-[#C9A227] transition-colors">Doações</a>
            <a href="#contacto" className="text-white/70 hover:text-[#C9A227] transition-colors">Contacto</a>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-8 text-center text-sm text-white/50">
          © {new Date().getFullYear()} JúrisAngola. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}