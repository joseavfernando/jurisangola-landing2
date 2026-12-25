"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import {
  LayoutDashboard,
  MessageSquare,
  BookOpen,
  Calendar,
  Heart,
  Users,
  LogOut,
  Menu,
  X,
} from "lucide-react";

import {
  type Profile,
  canManageMessages,
  canManageBooks,
  canManageActivities,
  canManageDonations,
  canViewDashboard,
  canManageProfiles,
} from "@/lib/auth";

type Props = {
  profile: Profile | null;
};

export default function Sidebar({ profile }: Props) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
  };

  const allItems = [
    {
      name: "Dashboard",
      href: "/admin",
      icon: LayoutDashboard,
      show: profile ? canViewDashboard(profile.role) : false,
    },
    {
      name: "Mensagens",
      href: "/admin/messages",
      icon: MessageSquare,
      show: profile ? canManageMessages(profile.role) : false,
    },
    {
      name: "Biblioteca",
      href: "/admin/books",
      icon: BookOpen,
      show: profile ? canManageBooks(profile.role) : false,
    },
    {
      name: "Actividades",
      href: "/admin/activities",
      icon: Calendar,
      show: profile ? canManageActivities(profile.role) : false,
    },
    {
      name: "Doações",
      href: "/admin/donations",
      icon: Heart,
      show: profile ? canManageDonations(profile.role) : false,
    },
    {
      name: "Perfis",
      href: "/admin/profiles",
      icon: Users,
      show: profile ? canManageProfiles(profile.role) : false,
    },
  ];

  const menuItems = allItems.filter((item) => item.show);

  const roleLabels: Record<string, string> = {
    super_admin: "Super Admin",
    admin: "Admin",
    editor: "Editor",
    financeiro: "Financeiro",
    viewer: "Viewer",
  };

  return (
    <>
      {/* Barra de topo, so no telemovel */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-14 items-center gap-3 bg-[#0A2540] px-4 text-white md:hidden">
        <button
          onClick={() => setOpen(true)}
          aria-label="Abrir menu"
          className="rounded-lg p-2 hover:bg-white/10"
        >
          <Menu size={22} />
        </button>
        <p className="text-base font-bold">
          Júris<span className="text-[#C9A227]">Angola</span>
        </p>
      </header>

      {/* Overlay da gaveta */}
      {open && (
        <button
          aria-label="Fechar menu"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex min-h-screen w-64 shrink-0 flex-col bg-[#0A2540] text-white transition-transform duration-300 md:static md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="border-b border-white/10 px-6 py-6">
          <div className="flex items-start justify-between">
            <h1 className="text-xl font-bold">
              Júris<span className="text-[#C9A227]">Angola</span>
            </h1>
            <button
              onClick={() => setOpen(false)}
              aria-label="Fechar menu"
              className="rounded-lg p-1 hover:bg-white/10 md:hidden"
            >
              <X size={20} />
            </button>
          </div>
          <p className="mt-1 text-xs text-white/60">Painel Administrativo</p>
          {profile && (
            <p className="mt-2 text-xs text-[#C9A227]">
              {roleLabels[profile.role] || profile.role}
            </p>
          )}
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-6">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#C9A227] text-[#0A2540]"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={18} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 px-4 py-6">
          {profile?.full_name && (
            <p className="mb-3 truncate px-4 text-xs text-white/50">
              {profile.full_name}
            </p>
          )}
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            <LogOut size={18} />
            Sair
          </button>
        </div>
      </aside>
    </>
  );
}
