import { supabase } from "./supabase.js";
import { APP_URL } from "./config.js";

function requireSupabase() {
  if (!supabase) throw new Error("Configura SUPABASE_URL i SUPABASE_ANON_KEY a js/config.js.");
}

function authRedirectUrl(authorizationId) {
  const redirectUrl = new URL(APP_URL);
  if (authorizationId) redirectUrl.searchParams.set("authorization_id", authorizationId);
  redirectUrl.hash = "login";
  return redirectUrl.toString();
}

export async function signUp({ fullName, username, email, birthDate, gender, phone, country, password, authorizationId }) {
  requireSupabase();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: authRedirectUrl(authorizationId),
      data: { full_name: fullName, username, birth_date: birthDate, gender, phone: phone || null, country }
    }
  });
  if (error) throw error;
  return data;
}

async function resolveLoginEmail(identifier) {
  if (identifier.includes("@")) return identifier;

  const { data, error } = await supabase.rpc("get_email_by_username", {
    p_username: identifier
  });
  if (error) throw error;
  return data || null;
}

export async function signIn(identifier, password) {
  requireSupabase();
  const email = await resolveLoginEmail(identifier);
  if (!email) throw new Error("Invalid login credentials");
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  if (!data.user.email_confirmed_at) {
    await supabase.auth.signOut();
    const unverified = new Error("Has de verificar el correu electrònic abans d'iniciar sessió.");
    unverified.code = "EMAIL_NOT_CONFIRMED";
    unverified.email = email;
    throw unverified;
  }
  return data;
}

export async function signOut() {
  requireSupabase();
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function resetPassword(email) {
  requireSupabase();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: APP_URL
  });
  if (error) throw error;
}

export async function updatePassword(newPassword) {
  requireSupabase();
  const { error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) throw error;
}

export async function updateFullName(fullName) {
  requireSupabase();
  const { error } = await supabase.auth.updateUser({
    data: { full_name: fullName }
  });
  if (error) throw error;
}

export async function resendVerification(email, authorizationId) {
  requireSupabase();
  const { error } = await supabase.auth.resend({
    type: "signup",
    email,
    options: { emailRedirectTo: authRedirectUrl(authorizationId) }
  });
  if (error) throw error;
}

export async function getCurrentUser() {
  requireSupabase();
  const { data, error } = await supabase.auth.getUser();
  if (error) throw error;
  return data.user;
}

export async function getCurrentSession() {
  requireSupabase();
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return data.session;
}

export async function isAuthenticated() {
  const session = await getCurrentSession();
  if (!session) return false;
  return Boolean(session.user.email_confirmed_at);
}

export async function getProfile(userId) {
  requireSupabase();
  const { data, error } = await supabase
    .from("profiles")
    .select("full_name, username, birth_date, gender, phone, country, services, created_at, updated_at")
    .eq("id", userId)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function revokeOAuthService(service) {
  requireSupabase();
  const session = await getCurrentSession();
  if (!session) throw new Error("An authenticated session is required.");
  const { data, error } = await supabase.functions.invoke("oauth-revoke-service", {
    body: {
      service,
      refresh_token: session.refresh_token
    }
  });
  if (error) {
    let responseBody = null;
    if (error.context instanceof Response) {
      responseBody = await error.context.clone().json().catch(() => null);
    }
    if (typeof responseBody?.error === "string") {
      throw new Error(responseBody.error);
    }
    throw error;
  }
  return data;
}

export async function updateProfile(userId, profile) {
  requireSupabase();
  const { error } = await supabase
    .from("profiles")
    .update(profile)
    .eq("id", userId);
  if (error) throw error;
}

export async function isUsernameAvailable(username) {
  requireSupabase();
  const { data, error } = await supabase.rpc("is_username_available", { p_username: username });
  if (error) throw error;
  return data === true;
}

export async function deleteAccount() {
  requireSupabase();
  const { data, error } = await supabase.functions.invoke("delete-account");
  if (error) throw error;
  const { error: signOutError } = await supabase.auth.signOut({ scope: "local" });
  if (signOutError) throw signOutError;
  return data;
}
