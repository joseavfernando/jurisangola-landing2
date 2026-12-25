"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { getCurrentProfile, type Profile, type UserRole } from "@/lib/auth";
import { UserPlus, X } from "lucide-react";

const roleOptions: { value: UserRole; label: string }[] = [
  { value: "super_admin", label: "Super Admin" },
  { value: "admin", label: "Admin" },
  { value: "editor", label: "Editor" },
  { value: "financeiro", label: "Financeiro" },
  { value: "viewer", label: "Viewer" },
];

export default function ProfilesPage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [currentUser, setCurrentUser] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [creating, setCreating] = useState(false);

  const [newUser, setNewUser] = useState({
    full_name: "",
    email: "",
    password: "",
    role: "viewer" as UserRole,
    department: "",
  });

  const fetchProfiles = async () => {
    setLoading(true);
    const me = await getCurrentProfile();
    setCurrentUser(me);

    const { data } = await supabase
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: true });

    setProfiles((data as Profile[]) || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchProfiles();
  }, []);

  const updateProfile = async (
    id: string,
    updates: Partial<Pick<Profile, "full_name" | "role" | "department">>
  ) => {
    setSavingId(id);
    setMessage("");
    setError("");

    const { error } = await supabase
      .from("profiles")
      .update(updates)
      .eq("id", id);

    if (error) {
      setError("Erro ao actualizar o perfil.");
    } else {
      setProfiles((prev) =>
        prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
      );
      setMessage("Perfil actualizado com sucesso.");
    }

    setSavingId(null);
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setError("");
    setMessage("");

    try {
      const res = await fetch("/api/admin/create-user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Erro ao criar membro.");
      }

      setMessage(`Membro ${newUser.full_name} criado com sucesso.`);
      setShowForm(false);
      setNewUser({
        full_name: "",
        email: "",
        password: "",
        role: "viewer",
        department: "",
      });
      await fetchProfiles();
    } catch (err: any) {
      setError(err.message || "Erro ao criar membro.");
    } finally {
      setCreating(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        <p className="text-gray-600">A carregar perfis...</p>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#0A2540]">Perfis</h1>
          <p className="text-gray-500 text-sm mt-1">
            Cria membros e gere os cargos da equipa
          </p>
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="inline-flex items-center gap-2 bg-[#C9A227] text-[#0A2540] px-4 py-2.5 rounded-lg font-semibold text-sm hover:bg-[#b8911f] transition"
        >
          <UserPlus size={18} />
          Novo Membro
        </button>
      </div>

      {message && (
        <div className="mb-4 text-sm bg-green-50 text-green-700 px-4 py-3 rounded-lg">
          {message}
        </div>
      )}
      {error && (
        <div className="mb-4 text-sm bg-red-50 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Formulário de criar membro */}
      {showForm && (
        <div className="bg-white rounded-xl border border-gray-100 p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#0A2540]">
              Criar Novo Membro
            </h2>
            <button
              onClick={() => setShowForm(false)}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
            >
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handleCreateUser} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome completo *
                </label>
                <input
                  type="text"
                  required
                  value={newUser.full_name}
                  onChange={(e) =>
                    setNewUser((prev) => ({ ...prev, full_name: e.target.value }))
                  }
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={newUser.email}
                  onChange={(e) =>
                    setNewUser((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password temporária *
                </label>
                <input
                  type="text"
                  required
                  minLength={6}
                  value={newUser.password}
                  onChange={(e) =>
                    setNewUser((prev) => ({ ...prev, password: e.target.value }))
                  }
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                  placeholder="Mínimo 6 caracteres"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cargo (Role) *
                </label>
                <select
                  value={newUser.role}
                  onChange={(e) =>
                    setNewUser((prev) => ({
                      ...prev,
                      role: e.target.value as UserRole,
                    }))
                  }
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                >
                  {roleOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Departamento
                </label>
                <input
                  type="text"
                  value={newUser.department}
                  onChange={(e) =>
                    setNewUser((prev) => ({
                      ...prev,
                      department: e.target.value,
                    }))
                  }
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                  placeholder="Ex: Conteúdo, Financeiro, Tecnologia..."
                />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={creating}
                className="bg-[#0A2540] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#0A2540]/90 transition disabled:opacity-60"
              >
                {creating ? "A criar..." : "Criar Membro"}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="text-gray-500 hover:text-gray-700 text-sm font-medium"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tabela de perfis */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Nome</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Cargo</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600 hidden md:table-cell">
                Departamento
              </th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600 text-right">
                Estado
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {profiles.map((profile) => {
              const isMe = currentUser?.id === profile.id;

              return (
                <tr key={profile.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <input
                      type="text"
                      defaultValue={profile.full_name || ""}
                      onBlur={(e) => {
                        if (e.target.value !== (profile.full_name || "")) {
                          updateProfile(profile.id, {
                            full_name: e.target.value,
                          });
                        }
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                    />
                    {isMe && (
                      <span className="text-xs text-[#C9A227] mt-1 inline-block">
                        (tu)
                      </span>
                    )}
                  </td>

                  <td className="px-6 py-4">
                    <select
                      defaultValue={profile.role}
                      onChange={(e) =>
                        updateProfile(profile.id, {
                          role: e.target.value as UserRole,
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                    >
                      {roleOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="px-6 py-4 hidden md:table-cell">
                    <input
                      type="text"
                      defaultValue={profile.department || ""}
                      onBlur={(e) => {
                        if (e.target.value !== (profile.department || "")) {
                          updateProfile(profile.id, {
                            department: e.target.value,
                          });
                        }
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                      placeholder="Departamento"
                    />
                  </td>

                  <td className="px-6 py-4 text-right">
                    <span className="text-xs text-gray-400">
                      {savingId === profile.id ? "A guardar..." : "Activo"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}