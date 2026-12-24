"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Message = {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
  is_read: boolean;
};

export default function AdminPage() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
    } else {
      setMessages(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.replace("/admin/login");
        return;
      }
      fetchMessages();
    };
    checkAuth();
  }, [router]);

  const markAsRead = async (id: string) => {
    const { error } = await supabase
      .from("contact_messages")
      .update({ is_read: true })
      .eq("id", id);

    if (!error) {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === id ? { ...msg, is_read: true } : msg
        )
      );
    }
  };

  const deleteMessage = async (id: string) => {
    if (!confirm("Apagar esta mensagem definitivamente?")) return;
    const { error } = await supabase
      .from("contact_messages")
      .delete()
      .eq("id", id);
    if (!error) {
      setMessages((prev) => prev.filter((msg) => msg.id !== id));
    } else {
      alert("Erro ao apagar a mensagem.");
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header do Admin */}
      <header className="bg-[#0A2540] text-white">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold">
              Júris<span className="text-[#C9A227]">Angola</span> Admin
            </h1>
            <p className="text-sm text-white/70">Painel de Mensagens</p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg text-sm transition"
          >
            Sair
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-[#0A2540]">
            Mensagens de Contacto
          </h2>
          <button
            onClick={fetchMessages}
            className="text-sm bg-[#C9A227] text-[#0A2540] px-4 py-2 rounded-lg font-medium hover:bg-[#b8911f] transition"
          >
            Actualizar
          </button>
        </div>

        {loading ? (
          <p className="text-gray-600">A carregar mensagens...</p>
        ) : messages.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center text-gray-500">
            Ainda não existem mensagens.
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`bg-white rounded-xl p-6 shadow-sm border ${
                  msg.is_read ? "border-gray-200" : "border-[#C9A227]"
                }`}
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-semibold text-[#0A2540]">
                        {msg.name}
                      </h3>
                      {!msg.is_read && (
                        <span className="text-xs bg-[#C9A227] text-[#0A2540] px-2 py-0.5 rounded-full font-medium">
                          Nova
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 mb-3">{msg.email}</p>
                    <p className="text-gray-700 whitespace-pre-wrap">
                      {msg.message}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-3">
                    <span className="text-xs text-gray-400">
                      {new Date(msg.created_at).toLocaleString("pt-AO")}
                    </span>
                    <button
                      onClick={() => deleteMessage(msg.id)}
                      className="text-sm text-red-600 border border-red-300 px-3 py-1.5 rounded-lg hover:bg-red-600 hover:text-white transition"
                    >
                      Apagar
                    </button>
                    {!msg.is_read && (
                      <button
                        onClick={() => markAsRead(msg.id)}
                        className="text-sm text-[#0A2540] border border-[#0A2540] px-3 py-1.5 rounded-lg hover:bg-[#0A2540] hover:text-white transition"
                      >
                        Marcar como lida
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}