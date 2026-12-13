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
  const apiKey = request.headers.get("apikey") ||
    Deno.env.get("SUPABASE_PUBLISHABLE_KEY") ||
    Deno.env.get("SUPABASE_ANON_KEY");
  if (!supabaseUrl || !serviceRoleKey || !apiKey) {
    return jsonResponse({ error: "Server configuration missing" }, 500);
  }

  const authHeader = request.headers.get("Authorization");
  const accessToken = authHeader?.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!accessToken) {
    return jsonResponse({ error: "Unauthorized" }, 401);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid request body" }, 400);
  }
  if (!body || typeof body !== "object") {
    return jsonResponse({ error: "Invalid request body" }, 400);
  }
  const requestBody = body as Record<string, unknown>;
  if (
    (requestBody.service !== "noteflow55" &&
      requestBody.service !== "estudipro") ||
    typeof requestBody.refresh_token !== "string" ||
    !requestBody.refresh_token
  ) {
    return jsonResponse({ error: "Invalid service revocation request" }, 400);
  }

  const service = requestBody.service;
  const clientIds = {
    noteflow55: Deno.env.get("NOTEFLOW55_OAUTH_CLIENT_ID")?.trim(),
    estudipro: Deno.env.get("ESTUDIPRO_OAUTH_CLIENT_ID")?.trim(),
  };
  const clientId = clientIds[service];
  if (!clientId) {
    return jsonResponse({ error: "OAuth service is not configured" }, 503);
  }
  if (
    clientIds.noteflow55 && clientIds.estudipro &&
    clientIds.noteflow55 === clientIds.estudipro
  ) {
    return jsonResponse({ error: "OAuth client mapping is ambiguous" }, 500);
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

  const { data: claimsData, error: claimsError } = await userClient.auth
    .getClaims(accessToken);
  if (claimsError || !claimsData?.claims) {
    return jsonResponse({ error: "Unauthorized" }, 401);
  }
  if (
    typeof claimsData.claims.client_id === "string" &&
    claimsData.claims.client_id.length > 0
  ) {
    return jsonResponse({ error: "OAuth clients cannot revoke user grants" }, 403);
  }

  const { error: sessionError } = await userClient.auth.setSession({
    access_token: accessToken,
    refresh_token: requestBody.refresh_token,
  });
  if (sessionError) {
    return jsonResponse({ error: "Could not validate the user session" }, 401);
  }

  const { error: revokeError } = await userClient.auth.oauth.revokeGrant(
    { clientId },
  );
  if (revokeError) {
    console.error("Could not revoke OAuth grant", revokeError);
    return jsonResponse({ error: "Could not revoke OAuth grant" }, 502);
  }

  const adminClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
  const { error: removeError } = await adminClient.rpc("remove_oauth_service", {
    p_user_id: userData.user.id,
    p_service: service,
  });
  if (removeError) {
    console.error("OAuth grant revoked but service record could not be removed", removeError);
    return jsonResponse({
      error: "OAuth access was revoked, but the service list could not be updated",
    }, 500);
  }

  return jsonResponse({ revoked: true, service }, 200);
});
