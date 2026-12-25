import { supabase } from "./supabase";

export type UserRole =
  | "super_admin"
  | "admin"
  | "editor"
  | "financeiro"
  | "viewer";

export type Profile = {
  id: string;
  full_name: string | null;
  role: UserRole;
  department: string | null;
  avatar_url: string | null;
};

export function canManageProfiles(role: UserRole) {
  return ["super_admin", "admin"].includes(role);
}

export async function getCurrentProfile(): Promise<Profile | null> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error || !data) return null;
  return data as Profile;
}

// Quem pode aceder ao Admin
export function canAccessAdmin(role: UserRole) {
  return ["super_admin", "admin", "editor", "financeiro"].includes(role);
}

// Permissões por área
export function canManageMessages(role: UserRole) {
  return ["super_admin", "admin"].includes(role);
}

export function canManageBooks(role: UserRole) {
  return ["super_admin", "admin", "editor"].includes(role);
}

export function canManageActivities(role: UserRole) {
  return ["super_admin", "admin", "editor"].includes(role);
}

export function canManageDonations(role: UserRole) {
  return ["super_admin", "admin", "financeiro"].includes(role);
}

export function canViewDashboard(role: UserRole) {
  return ["super_admin", "admin", "editor", "financeiro", "viewer"].includes(role);
}