"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Sidebar from "@/components/admin/Sidebar";
import { getCurrentProfile, canAccessAdmin, type Profile } from "@/lib/auth";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    const checkUser = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      // Não logado
      if (!session && pathname !== "/admin/login") {
        router.push("/admin/login");
        return;
      }

      // Já logado e tentou ir ao login
      if (session && pathname === "/admin/login") {
        router.push("/admin");
        return;
      }

      // Se está logado, buscar perfil e validar permissão
      if (session && pathname !== "/admin/login") {
        const currentProfile = await getCurrentProfile();

        if (!currentProfile || !canAccessAdmin(currentProfile.role)) {
          // Sem permissão → logout e redireciona
          await supabase.auth.signOut();
          router.push("/admin/login");
          return;
        }

        setProfile(currentProfile);
      }

      setLoading(false);
    };

    checkUser();
  }, [pathname, router]);

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-600">A carregar...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar profile={profile} />
      <main className="min-w-0 flex-1 overflow-auto pt-14 md:pt-0">{children}</main>
    </div>
  );
}