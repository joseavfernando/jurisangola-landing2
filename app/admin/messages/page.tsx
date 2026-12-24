"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { MessageSquare, BookOpen, Calendar } from "lucide-react";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    messages: 0,
    unread: 0,
    books: 0,
    activities: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      const { count: totalMessages } = await supabase
        .from("contact_messages")
        .select("*", { count: "exact", head: true });

      const { count: unreadMessages } = await supabase
        .from("contact_messages")
        .select("*", { count: "exact", head: true })
        .eq("is_read", false);

      setStats({
        messages: totalMessages || 0,
        unread: unreadMessages || 0,
        books: 0, // ainda não temos a tabela
        activities: 0, // ainda não temos a tabela
      });
    };

    fetchStats();
  }, []);

  const cards = [
    {
      title: "Mensagens",
      value: stats.messages,
      subtitle: `${stats.unread} não lidas`,
      icon: MessageSquare,
      color: "bg-blue-50 text-blue-700",
    },
    {
      title: "Livros",
      value: stats.books,
      subtitle: "Na biblioteca",
      icon: BookOpen,
      color: "bg-green-50 text-green-700",
    },
    {
      title: "Actividades",
      value: stats.activities,
      subtitle: "Registadas",
      icon: Calendar,
      color: "bg-orange-50 text-orange-700",
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#0A2540]">Dashboard</h1>
        <p className="text-gray-500 mt-1">
          Visão geral do ecossistema JúrisAngola
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${card.color}`}>
                  <Icon size={22} />
                </div>
              </div>
              <h3 className="text-sm font-medium text-gray-500">{card.title}</h3>
              <p className="text-3xl font-bold text-[#0A2540] mt-1">
                {card.value}
              </p>
              <p className="text-sm text-gray-400 mt-1">{card.subtitle}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}