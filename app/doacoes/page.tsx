"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";
import { Heart } from "lucide-react";

export default function DoacoesPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    donor_name: "",
    donor_email: "",
    amount: "",
    method: "Transferência",
    notes: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const { error } = await supabase.from("donations").insert([
        {
          donor_name: formData.donor_name || null,
          donor_email: formData.donor_email || null,
          amount: formData.amount ? parseFloat(formData.amount) : null,
          method: formData.method,
          notes: formData.notes || null,
          status: "pending",
          currency: "AOA",
        },
      ]);

      if (error) throw error;

      setSuccess(true);
      setFormData({
        donor_name: "",
        donor_email: "",
        amount: "",
        method: "Transferência",
        notes: "",
      });
    } catch (err) {
      console.error(err);
      setError("Ocorreu um erro ao registar a doação. Tenta novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />

      <main className="pt-20 min-h-screen bg-[#F5F7FA]">
        {/* Hero */}
        <section className="bg-[#0A2540] py-16">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-[#C9A227]/20 rounded-full mb-6">
              <Heart className="text-[#C9A227]" size={28} />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Apoie o JúrisAngola
            </h1>
            <p className="text-white/70">
              A sua contribuição ajuda a democratizar o acesso ao conhecimento jurídico em Angola.
            </p>
          </div>
        </section>

        <section className="max-w-2xl mx-auto px-4 py-16">
          {/* Informação bancária (exemplo - actualiza com os dados reais) */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-8">
            <h2 className="text-lg font-semibold text-[#0A2540] mb-4">
              Dados para Transferência
            </h2>
            <div className="space-y-2 text-sm text-gray-700">
              <p><span className="font-medium">Banco:</span> [Banco de Fomento de Angola - BFA]</p>
              <p><span className="font-medium">IBAN:</span> [000600002710856330139]</p>
              <p><span className="font-medium">Titular:</span> José Fernando</p>
              <p><span className="font-medium">Descrição:</span> Doação JúrisAngola</p>
            </div>
            <p className="text-xs text-gray-400 mt-4">
              Após a transferência, preencha o formulário abaixo para registarmos a sua doação.
            </p>
          </div>

          {/* Formulário */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
            <h2 className="text-lg font-semibold text-[#0A2540] mb-6">
              Registar Doação
            </h2>

            {success ? (
              <div className="text-center py-8">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-green-50 rounded-full mb-4">
                  <Heart className="text-green-600" size={28} />
                </div>
                <h3 className="text-xl font-semibold text-[#0A2540] mb-2">
                  Obrigado pelo seu apoio!
                </h3>
                <p className="text-gray-600 mb-6">
                  A sua doação foi registada. Entraremos em contacto se necessário.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="text-[#C9A227] font-medium hover:underline"
                >
                  Registar outra doação
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nome (opcional)
                  </label>
                  <input
                    type="text"
                    name="donor_name"
                    value={formData.donor_name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                    placeholder="O seu nome"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    E-mail (opcional)
                  </label>
                  <input
                    type="email"
                    name="donor_email"
                    value={formData.donor_email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                    placeholder="seuemail@exemplo.com"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Valor (AOA)
                    </label>
                    <input
                      type="number"
                      name="amount"
                      min="0"
                      step="0.01"
                      value={formData.amount}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                      placeholder="Ex: 5000"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Método
                    </label>
                    <select
                      name="method"
                      value={formData.method}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                    >
                      <option value="Transferência">Transferência</option>
                      <option value="Multicaixa">Multicaixa</option>
                      <option value="Outro">Outro</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Notas (opcional)
                  </label>
                  <textarea
                    name="notes"
                    rows={3}
                    value={formData.notes}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9A227] resize-none"
                    placeholder="Referência da transferência ou outra informação"
                  />
                </div>

                {error && (
                  <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#0A2540] text-white py-3.5 rounded-lg font-semibold hover:bg-[#0A2540]/90 transition disabled:opacity-60"
                >
                  {loading ? "A registar..." : "Registar Doação"}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}