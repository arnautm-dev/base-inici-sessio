import { supabase, supabaseConfigured } from "./supabase.js";
import { clearMessage, setLoading, showMessage, showScreen } from "./ui.js";

let state = "idle";
let currentAuthorizationId = null;

const scopeDescriptions = {
  openid: "Identificador del compte per a OpenID Connect",
  email: "Adreça electrònica i estat de verificació",
  profile: "Informació bàsica del perfil",
  phone: "Número de telèfon"
};

export function hasOAuthAuthorizationRequest() {
  return new URLSearchParams(window.location.search).has("authorization_id");
}

export function getOAuthAuthorizationId() {
  const authorizationIds = new URLSearchParams(window.location.search).getAll("authorization_id");
  if (authorizationIds.length !== 1 || !authorizationIds[0].trim()) return null;
  return authorizationIds[0];
}

export function isOAuthConsentRoute() {
  return window.location.pathname.replace(/\/+$/, "") === "/oauth/consent";
}

function consentElements() {
  return {
    loading: document.getElementById("oauth-consent-loading"),
    error: document.getElementById("oauth-consent-error"),
    content: document.getElementById("oauth-consent-content"),
    heading: document.getElementById("oauth-consent-heading"),
    clientInitial: document.getElementById("oauth-client-initial"),
    userName: document.getElementById("oauth-user-name"),
    userEmail: document.getElementById("oauth-user-email"),
    redirectUri: document.getElementById("oauth-redirect-uri"),
    scopeList: document.getElementById("oauth-scope-list"),
    approve: document.getElementById("oauth-approve-button"),
    deny: document.getElementById("oauth-deny-button")
  };
}

function showConsentError(message) {
  state = "error";
  const elements = consentElements();
  elements.loading.hidden = true;
  elements.content.hidden = true;
  elements.error.textContent = message;
  elements.error.hidden = false;
  showScreen("oauth-consent");
}

function showLoginPrompt(message) {
  state = "login";
  showMessage(message, "info");
  showScreen("login");
}

function renderScopeList(scope) {
  const list = consentElements().scopeList;
  list.replaceChildren();

  const requestedScopes = typeof scope === "string"
    ? [...new Set(scope.trim().split(/\s+/).filter(Boolean))]
    : [];

  if (!requestedScopes.length) {
    const item = document.createElement("li");
    item.textContent = "No s’han sol·licitat permisos d’identitat específics.";
    list.append(item);
    return;
  }

  requestedScopes.forEach((requestedScope) => {
    const item = document.createElement("li");
    item.textContent = scopeDescriptions[requestedScope] || requestedScope;
    list.append(item);
  });
}

function renderConsent(details, user) {
  const elements = consentElements();
  const clientName = details.client.name;
  const displayName = user.user_metadata?.full_name || user.user_metadata?.name || user.email || "Compte AuthIdenta";

  elements.heading.textContent = `${clientName} vol connectar-se amb el teu compte d’AuthIdenta`;
  elements.clientInitial.textContent = Array.from(clientName.trim())[0]?.toLocaleUpperCase("ca-ES") || "?";
  elements.userName.textContent = displayName;
  elements.userEmail.textContent = user.email || "";
  elements.redirectUri.textContent = details.redirect_uri;
  renderScopeList(details.scope);
  elements.loading.hidden = true;
  elements.error.hidden = true;
  elements.content.hidden = false;
}

async function getRequestErrorMessage(error) {
  const response = error?.context;
  if (!response || typeof response.clone !== "function") {
    return error?.message || "No s’ha pogut processar la decisió.";
  }

  const responseCopy = response.clone();
  let responseText;
  try {
    responseText = await responseCopy.text();
  } catch (readError) {
    return `${error?.message || "Error de la funció"} (HTTP ${response.status}; ${readError.message})`;
  }

  try {
    const body = JSON.parse(responseText);
    const message = body?.error || body?.message;
    if (typeof message === "string" && message) {
      return `${message} (HTTP ${response.status})`;
    }
  } catch (parseError) {
    if (!(parseError instanceof SyntaxError)) throw parseError;
  }

  return responseText.trim()
    ? `${responseText} (HTTP ${response.status})`
    : `${error?.message || "Error de la funció"} (HTTP ${response.status})`;
}

export async function initializeOAuthConsent({ retry = false } = {}) {
  if (state === "loading" || state === "ready" || state === "submitting" || state === "redirecting") return;
  if (state === "error" && !retry) return;
  if (state === "login" && !retry) return;

  const authorizationId = getOAuthAuthorizationId();
  if (!authorizationId) {
    showConsentError("L’enllaç d’autorització no és vàlid: falta un identificador de sol·licitud.");
    return;
  }

  if (!supabaseConfigured || !supabase) {
    showConsentError("AuthIdenta no està configurat per gestionar sol·licituds OAuth.");
    return;
  }

  state = "loading";
  currentAuthorizationId = authorizationId;
  clearMessage();
  const elements = consentElements();
  elements.error.hidden = true;
  elements.content.hidden = true;
  elements.loading.hidden = false;
  showScreen("oauth-consent");

  try {
    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
    if (sessionError) throw sessionError;
    if (!sessionData.session) {
      showLoginPrompt("Inicia sessió per revisar aquesta sol·licitud d’autorització. La sol·licitud es mantindrà en curs.");
      return;
    }

    const { data: userData, error: userError } = await supabase.auth.getUser();
    if (userError) {
      if (userError.name === "AuthSessionMissingError" || userError.status === 401) {
        showLoginPrompt("La sessió ha caducat. Inicia sessió per continuar amb l’autorització.");
        return;
      }
      throw userError;
    }
    if (!userData.user || !userData.user.email_confirmed_at) {
      showLoginPrompt("Inicia sessió amb un compte verificat per revisar aquesta sol·licitud.");
      return;
    }

    const { data: details, error: detailsError } =
      await supabase.auth.oauth.getAuthorizationDetails(authorizationId);
    if (detailsError) throw detailsError;
    if (!details) {
      throw new Error("Supabase no ha retornat els detalls necessaris d’aquesta sol·licitud.");
    }

    if (!("authorization_id" in details)) {
      if (typeof details.redirect_url !== "string" || !details.redirect_url) {
        throw new Error("Supabase no ha retornat una destinació vàlida per completar l’autorització.");
      }
      state = "redirecting";
      window.location.assign(details.redirect_url);
      return;
    }

    if (!details.client || typeof details.client.name !== "string" || !details.client.name.trim() ||
      typeof details.redirect_uri !== "string" || !details.redirect_uri) {
      throw new Error("Supabase no ha retornat els detalls necessaris d’aquesta sol·licitud.");
    }

    if (details.authorization_id !== authorizationId) {
      throw new Error("La sol·licitud retornada per Supabase no coincideix amb l’enllaç.");
    }

    renderConsent(details, userData.user);
    state = "ready";
  } catch (error) {
    showConsentError(error?.message || "No s’ha pogut validar la sol·licitud d’autorització.");
  }
}


async function submitDecision(decision) {
    if (
        state !== "ready" ||
        !currentAuthorizationId ||
        !supabase ||
        !["approve", "deny"].includes(decision)
    ) {
        return;
    }

    state = "submitting";

    const elements = consentElements();
    const activeButton = decision === "approve"
        ? elements.approve
        : elements.deny;

    const inactiveButton = decision === "approve"
        ? elements.deny
        : elements.approve;

    setLoading(activeButton, true, "Processant…");
    inactiveButton.disabled = true;
    elements.error.hidden = true;

    try {
        let redirectUrl;
        if (decision === "approve") {
            const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
            if (sessionError) throw sessionError;
            if (!sessionData.session) throw new Error("La sessió ha caducat. Inicia sessió i torna-ho a provar.");

            const { data, error } = await supabase.functions.invoke("oauth-consent-approve", {
                body: {
                    authorization_id: currentAuthorizationId,
                    refresh_token: sessionData.session.refresh_token
                }
            });
            if (error) throw error;
            redirectUrl = data?.redirect_url;
        } else {
            const { data, error } = await supabase.auth.oauth.denyAuthorization(currentAuthorizationId);
            if (error) throw error;
            redirectUrl = data?.redirect_url;
        }

        if (typeof redirectUrl !== "string" || !redirectUrl) {
            throw new Error(
                "Supabase no ha retornat una destinació vàlida per completar l'autorització."
            );
        }

        state = "redirecting";
        window.location.assign(redirectUrl);

    } catch (error) {
        state = "ready";

        elements.error.textContent = await getRequestErrorMessage(error);

        elements.error.hidden = false;

    } finally {
        if (state === "ready") {
            setLoading(activeButton, false);
            inactiveButton.disabled = false;
        }
    }
}


document.getElementById("oauth-approve-button").addEventListener("click", () => submitDecision("approve"));
document.getElementById("oauth-deny-button").addEventListener("click", () => submitDecision("deny"));
