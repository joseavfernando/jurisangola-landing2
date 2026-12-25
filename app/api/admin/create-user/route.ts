import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password, full_name, role, department } = body;

    if (!email || !password || !full_name || !role) {
      return NextResponse.json(
        { error: "Campos obrigatórios em falta." },
        { status: 400 }
      );
    }

    const allowedRoles = [
      "super_admin",
      "admin",
      "editor",
      "financeiro",
      "viewer",
    ];

    if (!allowedRoles.includes(role)) {
      return NextResponse.json({ error: "Role inválido." }, { status: 400 });
    }

    // 1. Criar utilizador no Auth
    const { data: authData, error: authError } =
      await getSupabaseAdmin().auth.admin.createUser({
        email,
        password,
        email_confirm: true, // já fica confirmado
        user_metadata: {
          full_name,
        },
      });

    if (authError || !authData.user) {
      return NextResponse.json(
        { error: authError?.message || "Erro ao criar utilizador." },
        { status: 400 }
      );
    }

    const userId = authData.user.id;

    // 2. Actualizar o profile (o trigger já criou com role viewer)
    const { error: profileError } = await getSupabaseAdmin()
      .from("profiles")
      .update({
        full_name,
        role,
        department: department || null,
      })
      .eq("id", userId);

    if (profileError) {
      return NextResponse.json(
        { error: "Utilizador criado, mas falhou ao actualizar o perfil." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      user: {
        id: userId,
        email,
        full_name,
        role,
      },
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro interno ao criar utilizador." },
      { status: 500 }
    );
  }
}