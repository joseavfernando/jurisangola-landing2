"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();

      // Se não estiver logado e não estiver na página de login → redireciona
      if (!session && pathname !== "/admin/login") {
        router.push("/admin/login");
        return;
      }

      // Se já estiver logado e tentar aceder ao login → manda para o admin
      if (session && pathname === "/admin/login") {
        router.push("/admin");
        return;
      }

      setLoading(false);
    };

    checkUser();
  }, [pathname, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-600">A carregar...</p>
      </div>
    );
  }

  return <>{children}</>;
}