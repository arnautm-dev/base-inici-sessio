import { createClient } from "https://esm.sh/@supabase/supabase-js@2.120.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function jsonResponse(body: Record<string, unknown>, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (request.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const noteflowClientId = Deno.env.get("NOTEFLOW55_OAUTH_CLIENT_ID")?.trim();
  const estudiProClientId = Deno.env.get("ESTUDIPRO_OAUTH_CLIENT_ID")?.trim();

  if (!supabaseUrl || !serviceRoleKey) {
    return jsonResponse({ error: "Server configuration missing" }, 500);
  }
  if (
    noteflowClientId && estudiProClientId &&
    noteflowClientId === estudiProClientId
  ) {
    return jsonResponse({ error: "OAuth client mapping is ambiguous" }, 500);
  }

  const authHeader = request.headers.get("Authorization");
  const accessToken = authHeader?.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!accessToken) {
    return jsonResponse({ error: "Unauthorized" }, 401);
  }

  const apiKey = request.headers.get("apikey") ||
    Deno.env.get("SUPABASE_PUBLISHABLE_KEY") ||
    Deno.env.get("SUPABASE_ANON_KEY");
  if (!apiKey) {
    return jsonResponse({ error: "Server configuration missing" }, 500);
  }

  let body: { authorization_id?: unknown; refresh_token?: unknown };
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid request body" }, 400);
  }
  if (
    typeof body.authorization_id !== "string" ||
    !body.authorization_id.trim() ||
    typeof body.refresh_token !== "string" ||
    !body.refresh_token
  ) {
    return jsonResponse({ error: "Invalid authorization request" }, 400);
  }

  const userClient = createClient(supabaseUrl, apiKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  const { data: userData, error: userError } = await userClient.auth.getUser(
    accessToken,
  );
  if (userError || !userData.user?.email_confirmed_at) {
    return jsonResponse({ error: "A verified user session is required" }, 401);
  }

  const { error: sessionError } = await userClient.auth.setSession({
    access_token: accessToken,
    refresh_token: body.refresh_token,
  });
  if (sessionError) {
    return jsonResponse({ error: "Could not validate the user session" }, 401);
  }

  const { data: details, error: detailsError } = await userClient.auth.oauth
    .getAuthorizationDetails(body.authorization_id);
  if (detailsError || !details || !("authorization_id" in details)) {
    return jsonResponse({
      error: "OAuth authorization request is invalid or expired",
    }, 400);
  }
  if (details.authorization_id !== body.authorization_id) {
    return jsonResponse(
      { error: "OAuth authorization request does not match" },
      400,
    );
  }

  const clientId = details.client?.id;
  const service = clientId === noteflowClientId
    ? "noteflow55"
    : clientId === estudiProClientId
    ? "estudipro"
    : null;
  if (!service) {
    return jsonResponse({
      error: "OAuth client is not configured for service tracking",
    }, 403);
  }

  const { data: approved, error: approvalError } = await userClient.auth.oauth
    .approveAuthorization(body.authorization_id);
  if (approvalError) {
    return jsonResponse({ error: approvalError.message }, 400);
  }
  if (typeof approved?.redirect_url !== "string" || !approved.redirect_url) {
    return jsonResponse({
      error: "Supabase did not return a valid authorization redirect",
    }, 502);
  }

  const adminClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
  const { error: recordError } = await adminClient.rpc("record_oauth_service", {
    p_user_id: userData.user.id,
    p_service: service,
  });
  if (recordError) {
    console.error("Could not record approved OAuth service", recordError);
    return jsonResponse({
      error: "Authorization succeeded but service recording failed",
    }, 500);
  }

  return jsonResponse({ redirect_url: approved.redirect_url }, 200);
});
