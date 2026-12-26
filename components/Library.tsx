import Link from "next/link";

export default function Library() {
  return (
    <section id="biblioteca" className="py-14 sm:py-20 md:py-28 bg-[#0A2540]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
          Biblioteca Digital
        </h2>
        <div className="w-20 h-1.5 bg-[#C9A227] mx-auto rounded-full mb-8"></div>

        <p className="text-base sm:text-lg text-white/80 leading-relaxed mb-8 max-w-2xl mx-auto">
          O JúrisAngola tem uma biblioteca digital dedicada ao Direito
          Angolano e Internacional, com obras e materiais jurídicos
          disponíveis para leitura e descarga gratuita.
        </p>

        <Link
          href="/biblioteca"
          className="inline-block bg-[#C9A227] text-[#0A2540] font-semibold px-6 py-3 rounded-lg transition-opacity hover:opacity-90"
        >
          Explorar a Biblioteca
        </Link>
      </div>
    </section>
  );
}
