"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Mail, MailOpen, X, ArrowLeft } from "lucide-react";

type Message = {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
  is_read: boolean;
};

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Message | null>(null);

  const fetchMessages = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) {
      setMessages(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const openMessage = async (msg: Message) => {
    setSelected(msg);

    if (!msg.is_read) {
      await supabase
        .from("contact_messages")
        .update({ is_read: true })
        .eq("id", msg.id);

      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, is_read: true } : m))
      );
    }
  };

  const unreadCount = messages.filter((m) => !m.is_read).length;

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center mb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#0A2540]">Mensagens</h1>
          <p className="text-gray-500 text-sm mt-1">
            {unreadCount > 0
              ? `${unreadCount} mensagem${unreadCount > 1 ? "s" : ""} não lida${unreadCount > 1 ? "s" : ""}`
              : "Todas as mensagens foram lidas"}
          </p>
        </div>
        <button
          onClick={fetchMessages}
          className="text-sm bg-[#C9A227] text-[#0A2540] px-4 py-2.5 sm:py-2 rounded-lg font-medium hover:bg-[#b8911f] transition w-full sm:w-auto"
        >
          Actualizar
        </button>
      </div>

      {loading ? (
        <p className="text-gray-600">A carregar mensagens...</p>
      ) : messages.length === 0 ? (
        <div className="bg-white rounded-xl p-6 sm:p-8 text-center text-gray-500">
          Ainda não existem mensagens.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 lg:gap-6">
          <div
            className={`lg:col-span-2 bg-white rounded-xl border border-gray-100 overflow-hidden ${
              selected ? "hidden lg:block" : "block"
            }`}
          >
            <div className="divide-y divide-gray-100 max-h-[calc(100vh-240px)] lg:max-h-[70vh] overflow-y-auto">
              {messages.map((msg) => (
                <button
                  key={msg.id}
                  onClick={() => openMessage(msg)}
                  className={`w-full text-left px-4 sm:px-5 py-4 hover:bg-gray-50 transition ${
                    selected?.id === msg.id ? "bg-gray-50" : ""
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-1 shrink-0">
                      {msg.is_read ? (
                        <MailOpen size={16} className="text-gray-400" />
                      ) : (
                        <Mail size={16} className="text-[#C9A227]" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p
                          className={`text-sm truncate ${
                            msg.is_read
                              ? "text-gray-600"
                              : "font-semibold text-[#0A2540]"
                          }`}
                        >
                          {msg.name}
                        </p>
                        <span className="text-xs text-gray-400 whitespace-nowrap shrink-0">
                          {new Date(msg.created_at).toLocaleDateString("pt-AO")}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 truncate">{msg.email}</p>
                      <p className="text-xs text-gray-400 truncate mt-1">
                        {msg.message}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div
            className={`lg:col-span-3 bg-white rounded-xl border border-gray-100 p-4 sm:p-6 min-h-[300px] lg:min-h-[400px] ${
              selected ? "block" : "hidden lg:block"
            }`}
          >
            {selected ? (
              <div>
                <button
                  onClick={() => setSelected(null)}
                  className="lg:hidden inline-flex items-center gap-1 text-sm text-gray-500 mb-4"
                >
                  <ArrowLeft size={16} /> Voltar à lista
                </button>

                <div className="flex items-start justify-between gap-3 mb-6">
                  <div className="min-w-0">
                    <h2 className="text-lg sm:text-xl font-semibold text-[#0A2540] break-words">
                      {selected.name}
                    </h2>
                    <p className="text-sm text-gray-500 mt-1 break-all">{selected.email}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {new Date(selected.created_at).toLocaleString("pt-AO")}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelected(null)}
                    className="hidden lg:block p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition shrink-0"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="border-t border-gray-100 pt-6">
                  <p className="text-gray-700 whitespace-pre-wrap break-words leading-relaxed">
                    {selected.message}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100">
                  <a
                    href={`mailto:${selected.email}?subject=Re: Contacto JúrisAngola`}
                    className="inline-flex items-center justify-center gap-2 bg-[#0A2540] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-[#0A2540]/90 transition w-full sm:w-auto"
                  >
                    Responder por Email
                  </a>
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <Mail size={40} className="mx-auto mb-3 opacity-30" />
                  <p>Selecciona uma mensagem para ler</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
