"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import {
  MessageSquare,
  BookOpen,
  Calendar,
  Heart,
  ArrowRight,
} from "lucide-react";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    messages: 0,
    unread: 0,
    books: 0,
    activities: 0,
    donations: 0,
    donationsPending: 0,
    donationsTotal: 0,
  });
  const [recentMessages, setRecentMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const [
        { count: totalMessages },
        { count: unreadMessages },
        { count: totalBooks },
        { count: totalActivities },
        { count: totalDonations },
        { count: pendingDonations },
        { data: confirmedDonations },
        { data: messages },
      ] = await Promise.all([
        supabase
          .from("contact_messages")
          .select("*", { count: "exact", head: true }),
        supabase
          .from("contact_messages")
          .select("*", { count: "exact", head: true })
          .eq("is_read", false),
        supabase.from("books").select("*", { count: "exact", head: true }),
        supabase.from("activities").select("*", { count: "exact", head: true }),
        supabase.from("donations").select("*", { count: "exact", head: true }),
        supabase
          .from("donations")
          .select("*", { count: "exact", head: true })
          .eq("status", "pending"),
        supabase
          .from("donations")
          .select("amount")
          .eq("status", "confirmed"),
        supabase
          .from("contact_messages")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(5),
      ]);

      const totalAmount =
        confirmedDonations?.reduce(
          (sum, d) => sum + (Number(d.amount) || 0),
          0
        ) || 0;

      setStats({
        messages: totalMessages || 0,
        unread: unreadMessages || 0,
        books: totalBooks || 0,
        activities: totalActivities || 0,
        donations: totalDonations || 0,
        donationsPending: pendingDonations || 0,
        donationsTotal: totalAmount,
      });

      setRecentMessages(messages || []);
      setLoading(false);
    };

    fetchData();
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-AO", {
      style: "currency",
      currency: "AOA",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const cards = [
    {
      title: "Mensagens",
      value: stats.messages,
      subtitle: `${stats.unread} não lidas`,
      icon: MessageSquare,
      color: "bg-blue-50 text-blue-700",
      href: "/admin/messages",
    },
    {
      title: "Livros",
      value: stats.books,
      subtitle: "Na biblioteca",
      icon: BookOpen,
      color: "bg-green-50 text-green-700",
      href: "/admin/books",
    },
    {
      title: "Actividades",
      value: stats.activities,
      subtitle: "Registadas",
      icon: Calendar,
      color: "bg-orange-50 text-orange-700",
      href: "/admin/activities",
    },
    {
      title: "Doações",
      value: stats.donations,
      subtitle: `${stats.donationsPending} pendentes`,
      icon: Heart,
      color: "bg-pink-50 text-pink-700",
      href: "/admin/donations",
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

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.href}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${card.color}`}>
                  <Icon size={22} />
                </div>
                <ArrowRight size={16} className="text-gray-300" />
              </div>
              <h3 className="text-sm font-medium text-gray-500">{card.title}</h3>
              <p className="text-3xl font-bold text-[#0A2540] mt-1">
                {loading ? "—" : card.value}
              </p>
              <p className="text-sm text-gray-400 mt-1">{card.subtitle}</p>
            </Link>
          );
        })}
      </div>

      {/* Total de doações confirmadas */}
      <div className="bg-white rounded-xl border border-gray-100 p-6 mb-8">
        <h2 className="text-sm font-medium text-gray-500 mb-1">
          Total de Doações Confirmadas
        </h2>
        <p className="text-3xl font-bold text-[#0A2540]">
          {loading ? "—" : formatCurrency(stats.donationsTotal)}
        </p>
      </div>

      {/* Mensagens recentes */}
      <div className="bg-white rounded-xl border border-gray-100">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-[#0A2540]">Mensagens Recentes</h2>
          <Link
            href="/admin/messages"
            className="text-sm text-[#C9A227] hover:underline font-medium"
          >
            Ver todas
          </Link>
        </div>

        {loading ? (
          <p className="p-6 text-gray-500">A carregar...</p>
        ) : recentMessages.length === 0 ? (
          <p className="p-6 text-gray-500">Ainda não existem mensagens.</p>
        ) : (
          <div className="divide-y divide-gray-100">
            {recentMessages.map((msg) => (
              <div
                key={msg.id}
                className="px-6 py-4 hover:bg-gray-50 transition"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium text-[#0A2540]">{msg.name}</p>
                      {!msg.is_read && (
                        <span className="text-xs bg-[#C9A227] text-[#0A2540] px-2 py-0.5 rounded-full font-medium">
                          Nova
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 mb-1">{msg.email}</p>
                    <p className="text-sm text-gray-600 line-clamp-1">
                      {msg.message}
                    </p>
                  </div>
                  <span className="text-xs text-gray-400 whitespace-nowrap">
                    {new Date(msg.created_at).toLocaleDateString("pt-AO")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}