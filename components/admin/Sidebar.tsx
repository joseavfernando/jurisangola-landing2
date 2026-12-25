"use client";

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
    <aside className="w-64 bg-[#0A2540] text-white min-h-screen flex flex-col">
      <div className="px-6 py-6 border-b border-white/10">
        <h1 className="text-xl font-bold">
          Júris<span className="text-[#C9A227]">Angola</span>
        </h1>
        <p className="text-xs text-white/60 mt-1">Painel Administrativo</p>
        {profile && (
          <p className="text-xs text-[#C9A227] mt-2">
            {roleLabels[profile.role] || profile.role}
          </p>
        )}
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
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

      <div className="px-4 py-6 border-t border-white/10">
        {profile?.full_name && (
          <p className="px-4 text-xs text-white/50 mb-3 truncate">
            {profile.full_name}
          </p>
        )}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white w-full transition-colors"
        >
          <LogOut size={18} />
          Sair
        </button>
      </div>
    </aside>
  );
}