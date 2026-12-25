"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Donation = {
  id: string;
  donor_name: string | null;
  donor_email: string | null;
  amount: number | null;
  currency: string;
  method: string | null;
  status: string;
  notes: string | null;
  created_at: string;
};

export default function DonationsPage() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchDonations = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("donations")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) {
      setDonations(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase
      .from("donations")
      .update({ status })
      .eq("id", id);

    if (!error) {
      setDonations((prev) =>
        prev.map((d) => (d.id === id ? { ...d, status } : d))
      );
    }
  };

  const formatAmount = (amount: number | null, currency: string) => {
    if (amount === null) return "—";
    return new Intl.NumberFormat("pt-AO", {
      style: "currency",
      currency: currency || "AOA",
    }).format(amount);
  };

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-50 text-yellow-700",
    confirmed: "bg-green-50 text-green-700",
    cancelled: "bg-red-50 text-red-700",
  };

  const statusLabels: Record<string, string> = {
    pending: "Pendente",
    confirmed: "Confirmada",
    cancelled: "Cancelada",
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#0A2540]">Doações</h1>
          <p className="text-gray-500 text-sm mt-1">
            Gere as doações recebidas pelo projecto
          </p>
        </div>
        <button
          onClick={fetchDonations}
          className="text-sm bg-[#C9A227] text-[#0A2540] px-4 py-2 rounded-lg font-medium hover:bg-[#b8911f] transition"
        >
          Actualizar
        </button>
      </div>

      {loading ? (
        <p className="text-gray-600">A carregar doações...</p>
      ) : donations.length === 0 ? (
        <div className="bg-white rounded-xl p-12 text-center border border-gray-100">
          <p className="text-gray-500">Ainda não existem doações registadas.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Doador</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Valor</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600 hidden md:table-cell">Método</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Estado</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600 hidden lg:table-cell">Data</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600 text-right">Acções</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {donations.map((donation) => (
                <tr key={donation.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <p className="font-medium text-[#0A2540]">
                      {donation.donor_name || "Anónimo"}
                    </p>
                    {donation.donor_email && (
                      <p className="text-xs text-gray-500">{donation.donor_email}</p>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-700">
                    {formatAmount(donation.amount, donation.currency)}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 hidden md:table-cell">
                    {donation.method || "—"}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        statusColors[donation.status] || "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {statusLabels[donation.status] || donation.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 hidden lg:table-cell">
                    {new Date(donation.created_at).toLocaleDateString("pt-AO")}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      {donation.status === "pending" && (
                        <>
                          <button
                            onClick={() => updateStatus(donation.id, "confirmed")}
                            className="text-xs bg-green-50 text-green-700 px-3 py-1.5 rounded-lg hover:bg-green-100 transition"
                          >
                            Confirmar
                          </button>
                          <button
                            onClick={() => updateStatus(donation.id, "cancelled")}
                            className="text-xs bg-red-50 text-red-700 px-3 py-1.5 rounded-lg hover:bg-red-100 transition"
                          >
                            Cancelar
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}