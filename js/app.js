import { supabase, supabaseConfigured } from "./supabase.js";
import * as auth from "./auth.js";
import * as validation from "./validation.js";
import { bindPasswordToggles, clearFieldErrors, clearMessage, setFieldError, setLoading, showMessage, showScreen } from "./ui.js";
import { getOAuthAuthorizationId, hasOAuthAuthorizationRequest, initializeOAuthConsent, isOAuthConsentRoute } from "./oauth-consent.js";

let pendingVerificationEmail = "";
let editableProfile = null;
let passwordRecoveryInProgress = false;

const profileServiceLabels = new Map([
  ["noteflow55", "Noteflow55"],
  ["estudipro", "EstudiPro"]
]);

function formValues(form) {
  return Object.fromEntries(new FormData(form).entries());
}

function fillEditProfileForm(profile) {
  document.getElementById("edit-full-name").value = profile?.full_name || "";
  document.getElementById("edit-birth-date").value = profile?.birth_date || "";
  document.getElementById("edit-gender").value = profile?.gender || "";
  document.getElementById("edit-phone").value = profile?.phone || "";
  document.getElementById("edit-country").value = profile?.country || "";
  clearFieldErrors(document.getElementById("edit-profile-form"));
}

function renderProfileServices(services) {
  const list = document.getElementById("profile-services");
  const serviceIds = Array.isArray(services) ? services.filter((service) => typeof service === "string") : [];

  list.replaceChildren();
  if (serviceIds.length === 0) {
    const item = document.createElement("li");
    item.textContent = "No tens cap servei autoritzat.";
    list.append(item);
    return;
  }

  serviceIds.forEach((service) => {
    const item = document.createElement("li");
    item.className = "profile-services__item";
    const name = document.createElement("span");
    name.className = "profile-services__name";
    name.textContent = profileServiceLabels.get(service) || service;
    const revokeButton = document.createElement("button");
    revokeButton.className = "profile-services__revoke";
    revokeButton.type = "button";
    revokeButton.dataset.revokeService = service;
    revokeButton.textContent = "Revocar";
    revokeButton.setAttribute("aria-label", `Revocar l’accés de ${name.textContent}`);
    item.append(name, revokeButton);
    list.append(item);
  });
}

function mapError(error) {
  const message = error?.message || "";
  if (error?.code === "EMAIL_NOT_CONFIRMED") return message;
  if (/row-level security|permission denied|not authorized/i.test(message)) {
    return "No tens permís per modificar aquestes dades.";
  }
  if (/violates.*check constraint|invalid birth date|invalid gender|invalid country/i.test(message)) {
    return "Alguna dada no té un format vàlid. Revisa el formulari.";
  }
  if (/invalid login credentials/i.test(message)) return "El correu, l'usuari o la contrasenya no són correctes.";
  if (/email not confirmed/i.test(message)) return "Has de verificar el correu electrònic abans d'iniciar sessió.";
  if (/already registered|user already registered/i.test(message)) return "Aquest correu ja té un compte registrat.";
  if (/password/i.test(message) && /weak/i.test(message)) return "Escull una contrasenya més segura.";
  if (/expired|otp_expired/i.test(message)) return "L'enllaç ha caducat o no és vàlid. Sol·licita'n un de nou.";
  if (/rate limit|too many requests/i.test(message)) return "Has fet massa intents. Espera uns minuts abans de tornar-ho a provar.";
  return "No s'ha pogut completar l'operació. Torna-ho a provar.";
}

async function renderPrivateScreen(targetScreen = "private") {
  try {
    const user = await auth.getCurrentUser();
    if (!user || !user.email_confirmed_at) {
      showScreen("login");
      return;
    }
    const profile = await auth.getProfile(user.id);
    editableProfile = profile;
    document.getElementById("profile-full-name").textContent = profile?.full_name || "—";
    document.getElementById("profile-username").textContent = profile?.username || "—";
    document.getElementById("profile-email").textContent = user.email || "—";
    document.getElementById("profile-email-verified").hidden = !user.email_confirmed_at;
    document.getElementById("profile-birth-date").textContent = profile?.birth_date || "—";
    const genderLabels = {
      home: "Home",
      dona: "Dona",
      "no-binari": "No-binari",
      "prefereixo-no-dir-ho": "Prefereixo no dir-ho"
    };
    document.getElementById("profile-gender").textContent = genderLabels[profile?.gender] || "—";
    document.getElementById("profile-phone").textContent = profile?.phone || "No proporcionat";
    document.getElementById("profile-country").textContent = profile?.country || "—";
    document.getElementById("profile-created-at").textContent = new Date(user.created_at).toLocaleDateString("ca-ES");
    renderProfileServices(profile?.services);
    if (targetScreen === "edit-profile") fillEditProfileForm(profile);
    showScreen(targetScreen);
  } catch (error) {
    showMessage(mapError(error), "error");
  }
}

async function checkSessionAndHash() {
  if (isOAuthConsentRoute() || hasOAuthAuthorizationRequest()) {
    await initializeOAuthConsent();
    return;
  }

  if (!supabaseConfigured) {
    showScreen("login");
    showMessage("Configura les credencials públiques de Supabase a js/config.js.", "error");
    return;
  }

  const hash = window.location.hash.slice(1);
  const hashParams = new URLSearchParams(hash);
  if (hashParams.get("type") === "recovery") {
    const session = await auth.getCurrentSession();
    if (session) showScreen("reset-password");
    else {
      showScreen("reset-request");
      showMessage("L'enllaç no és vàlid o ha caducat. Sol·licita'n un de nou.", "error");
    }
    return;
  }
  if (hash === "reset-password") {
    const session = await auth.getCurrentSession();
    if (session) showScreen("reset-password");
    else {
      showScreen("reset-request");
      showMessage("L'enllaç no és vàlid o ha caducat. Sol·licita'n un de nou.", "error");
    }
    return;
  }
  if (hash === "signup") {
    showScreen("signup");
    return;
  }
  if (hash === "reset-request") {
    showScreen("reset-request");
    return;
  }

  const authenticated = await auth.isAuthenticated();
  if (authenticated) {
    if (passwordRecoveryInProgress) showScreen("reset-password");
    else if (hash === "change-password") showScreen("change-password");
    else if (hash === "edit-profile") await renderPrivateScreen("edit-profile");
    else await renderPrivateScreen();
  } else if (hash === "login" || !hash || ["private", "change-password", "edit-profile"].includes(hash)) {
    showScreen("login");
  } else {
    showScreen(hash && document.getElementById(`screen-${hash}`) ? hash : "login");
  }
}

bindPasswordToggles();

document.getElementById("signup-birth-date").max = new Date().toISOString().slice(0, 10);
document.getElementById("edit-birth-date").max = new Date().toISOString().slice(0, 10);

document.querySelectorAll("[data-screen-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    clearMessage();
    showScreen(link.dataset.screenLink);
  });
});

document.getElementById("login-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const values = formValues(form);
  clearFieldErrors(form);
  const errors = validation.validateLogin(values);
  Object.entries(errors).forEach(([name, message]) => setFieldError(name === "email" ? "login-email" : "login-password", message));
  if (Object.keys(errors).length) return;

  const button = form.querySelector("button[type='submit']");
  setLoading(button, true);
  try {
    await auth.signIn(values.email.trim(), values.password);
    clearMessage();
    if (hasOAuthAuthorizationRequest()) await initializeOAuthConsent({ retry: true });
    else await renderPrivateScreen();
  } catch (error) {
    pendingVerificationEmail = error.email || values.email.trim();
    showMessage(mapError(error), "error");
  } finally {
    setLoading(button, false);
  }
});

const signupForm = document.getElementById("signup-form");
signupForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const values = formValues(signupForm);
  values.fullName = validation.trimValue(values.fullName);
  values.username = values.username.trim();
  clearFieldErrors(signupForm);
  const errors = validation.validateSignup(values);
  const idMap = {
    fullName: "signup-full-name",
    username: "signup-username",
    email: "signup-email",
    birthDate: "signup-birth-date",
    gender: "signup-gender",
    phone: "signup-phone",
    country: "signup-country",
    password: "signup-password",
    passwordConfirm: "signup-password-confirm"
  };
  Object.entries(errors).forEach(([name, message]) => setFieldError(idMap[name], message));
  if (Object.keys(errors).length) return;

  const button = signupForm.querySelector("button[type='submit']");
  setLoading(button, true);
  try {
    const available = await auth.isUsernameAvailable(values.username);
    if (!available) {
      setFieldError("signup-username", "Aquest nom d'usuari ja està en ús.");
      return;
    }
    await auth.signUp({
      fullName: values.fullName,
      username: values.username,
      email: values.email.trim(),
      birthDate: values.birthDate,
      gender: values.gender,
      phone: values.phone.trim(),
      country: values.country.trim(),
      password: values.password,
      authorizationId: getOAuthAuthorizationId()
    });
    pendingVerificationEmail = values.email.trim();
    document.getElementById("verification-email").textContent = pendingVerificationEmail;
    showScreen("verification");
  } catch (error) {
    showMessage(mapError(error), "error");
  } finally {
    setLoading(button, false);
  }
});

signupForm.querySelectorAll("input, select").forEach((field) => {
  const validateField = () => {
    const values = formValues(signupForm);
    const errors = validation.validateSignup(values);
    const idMap = {
      fullName: "signup-full-name",
      username: "signup-username",
      email: "signup-email",
      birthDate: "signup-birth-date",
      gender: "signup-gender",
      phone: "signup-phone",
      country: "signup-country",
      password: "signup-password",
      passwordConfirm: "signup-password-confirm"
    };
    Object.entries(idMap).forEach(([name, inputId]) => {
      const field = document.getElementById(inputId);
      if (field.value) setFieldError(inputId, errors[name] || "");
      else setFieldError(inputId, "");
    });
  };
  field.addEventListener("input", validateField);
  field.addEventListener("change", validateField);
});

document.getElementById("resend-verification").addEventListener("click", async (event) => {
  const button = event.currentTarget;
  setLoading(button, true);
  try {
    await auth.resendVerification(pendingVerificationEmail, getOAuthAuthorizationId());
    showMessage("Hem tornat a enviar el correu de verificació.", "success");
  } catch (error) {
    showMessage(mapError(error), "error");
  } finally {
    setLoading(button, false);
  }
});

document.getElementById("reset-request-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const values = formValues(form);
  clearFieldErrors(form);
  setFieldError("reset-email", !values.email ? "El correu electrònic és obligatori." :
    validation.isValidEmail(values.email) ? "" : "Introdueix un correu vàlid.");
  if (!validation.isValidEmail(values.email)) return;
  const button = form.querySelector("button[type='submit']");
  setLoading(button, true);
  try {
    await auth.resetPassword(values.email.trim());
  } catch (error) {
    // Do not reveal whether the address exists.
  } finally {
    setLoading(button, false);
  }
  showMessage("Si el compte existeix, rebràs un correu amb les instruccions.", "success");
});

document.getElementById("reset-password-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const values = formValues(form);
  clearFieldErrors(form);
  const errors = validation.validatePasswordReset(values);
  if (errors.password) setFieldError("new-password", errors.password);
  if (errors.passwordConfirm) setFieldError("new-password-confirm", errors.passwordConfirm);
  if (Object.keys(errors).length) return;
  const button = form.querySelector("button[type='submit']");
  setLoading(button, true);
  let passwordUpdated = false;
  try {
    await auth.updatePassword(values.password);
    passwordUpdated = true;
    await auth.signOut();
    showMessage("La contrasenya s'ha actualitzat correctament.", "success");
    showScreen("login");
  } catch (error) {
    showMessage(passwordUpdated
      ? "La contrasenya s'ha canviat, però no s'ha pogut tancar la sessió. Tanca-la manualment."
      : mapError(error), "error");
  } finally {
    setLoading(button, false);
  }
});

document.getElementById("change-password-button").addEventListener("click", () => {
  clearMessage();
  showScreen("change-password");
});

document.getElementById("edit-profile-button").addEventListener("click", () => {
  clearMessage();
  if (!editableProfile) return;
  fillEditProfileForm(editableProfile);
  showScreen("edit-profile");
});

document.getElementById("edit-profile-cancel").addEventListener("click", (event) => {
  event.preventDefault();
  clearMessage();
  showScreen("private");
});

document.getElementById("edit-profile-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const values = formValues(form);
  values.fullName = validation.trimValue(values.fullName);
  values.country = values.country.trim();
  values.phone = values.phone.trim();
  clearFieldErrors(form);

  const errors = validation.validateProfile(values);
  const idMap = {
    fullName: "edit-full-name",
    birthDate: "edit-birth-date",
    gender: "edit-gender",
    phone: "edit-phone",
    country: "edit-country"
  };
  Object.entries(errors).forEach(([name, message]) => setFieldError(idMap[name], message));
  if (Object.keys(errors).length) return;

  const button = form.querySelector("button[type='submit']");
  setLoading(button, true);
  try {
    const user = await auth.getCurrentUser();
    await auth.updateFullName(values.fullName);
    await auth.updateProfile(user.id, {
      full_name: values.fullName,
      birth_date: values.birthDate,
      gender: values.gender,
      phone: values.phone || null,
      country: values.country
    });
    await renderPrivateScreen();
    showMessage("Les teves dades s'han actualitzat correctament.", "success");
  } catch (error) {
    showMessage(mapError(error), "error");
  } finally {
    setLoading(button, false);
  }
});

document.getElementById("change-password-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const values = formValues(form);
  clearFieldErrors(form);
  const errors = validation.validatePasswordReset(values);
  if (errors.password) setFieldError("change-new-password", errors.password);
  if (errors.passwordConfirm) setFieldError("change-password-confirm", errors.passwordConfirm);
  if (Object.keys(errors).length) return;
  const button = form.querySelector("button[type='submit']");
  setLoading(button, true);
  try {
    await auth.updatePassword(values.password);
    showScreen("private");
    showMessage("La contrasenya s'ha actualitzat correctament.", "success");
  } catch (error) {
    showMessage(mapError(error), "error");
  } finally {
    setLoading(button, false);
  }
});

document.getElementById("logout-button").addEventListener("click", async (event) => {
  const button = event.currentTarget;
  setLoading(button, true);
  try {
    await auth.signOut();
    clearMessage();
    showScreen("login");
  } catch (error) {
    showMessage(mapError(error), "error");
  } finally {
    setLoading(button, false);
  }
});

const revokeServiceDialog = document.getElementById("revoke-service-dialog");
let pendingServiceRevocation = null;
document.getElementById("profile-services").addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest("[data-revoke-service]");
  if (!button) return;
  pendingServiceRevocation = button.dataset.revokeService;
  document.getElementById("revoke-service-name").textContent =
    profileServiceLabels.get(pendingServiceRevocation) || pendingServiceRevocation;
  document.getElementById("revoke-service-error").hidden = true;
  revokeServiceDialog.showModal();
});
document.getElementById("revoke-service-cancel").addEventListener("click", () => {
  pendingServiceRevocation = null;
  revokeServiceDialog.close();
});
document.getElementById("revoke-service-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!pendingServiceRevocation) return;
  const service = pendingServiceRevocation;
  const serviceName = profileServiceLabels.get(service) || service;
  const button = document.getElementById("revoke-service-confirm");
  setLoading(button, true);
  try {
    await auth.revokeOAuthService(service);
    if (editableProfile) {
      const services = Array.isArray(editableProfile.services) ? editableProfile.services : [];
      editableProfile.services = services.filter((item) => item !== service);
    }
    renderProfileServices(editableProfile?.services);
    pendingServiceRevocation = null;
    revokeServiceDialog.close();
    showMessage(`S’ha revocat l’accés de ${serviceName}. Les dades del servei no s’han eliminat.`, "success");
  } catch (error) {
    const errorNotice = document.getElementById("revoke-service-error");
    if (error?.message === "OAuth access was revoked, but the service list could not be updated") {
      pendingServiceRevocation = null;
      revokeServiceDialog.close();
      showMessage("L’accés s’ha revocat, però no s’ha pogut actualitzar la llista. Comprova que la migració OAuth estigui aplicada.", "error");
    } else {
      errorNotice.textContent = error?.message === "OAuth service is not configured"
        ? "Aquest servei no està configurat per a la revocació. Consulta l’administrador."
        : "No s’ha pogut revocar l’accés. Torna-ho a provar.";
      errorNotice.hidden = false;
    }
  } finally {
    setLoading(button, false);
  }
});

const deleteDialog = document.getElementById("delete-account-dialog");
document.getElementById("delete-account-button").addEventListener("click", () => {
  document.getElementById("delete-confirmation").value = "";
  deleteDialog.showModal();
});
document.getElementById("delete-cancel").addEventListener("click", () => deleteDialog.close());
document.getElementById("delete-account-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const confirmation = document.getElementById("delete-confirmation").value;
  if (confirmation !== "ELIMINAR") {
    showMessage("Escriu ELIMINAR exactament per confirmar.", "error");
    return;
  }
  const button = event.currentTarget.querySelector("button[type='submit']");
  setLoading(button, true);
  try {
    await auth.deleteAccount();
    deleteDialog.close();
    showScreen("login");
    showMessage("El compte s'ha eliminat.", "success");
  } catch (error) {
    showMessage("L'eliminació no està configurada o no s'ha pogut completar. Consulta el README.", "error");
  } finally {
    setLoading(button, false);
  }
});

if (supabaseConfigured) {
  supabase.auth.onAuthStateChange((event) => {
    if (event === "PASSWORD_RECOVERY") {
      passwordRecoveryInProgress = true;
      showScreen("reset-password");
    }
    if (event === "SIGNED_IN") {
      if (!hasOAuthAuthorizationRequest() && !isOAuthConsentRoute()) {
        auth.isAuthenticated().then((authenticated) => {
          if (authenticated) renderPrivateScreen();
        });
      }
    }
    if (event === "SIGNED_OUT") {
      passwordRecoveryInProgress = false;
      const hash = window.location.hash;
      if (!["#signup", "#reset-request", "#reset-password"].includes(hash)) showScreen("login");
    }
  });
}

window.addEventListener("hashchange", checkSessionAndHash);
checkSessionAndHash();
