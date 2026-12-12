export function showScreen(name) {
  document.querySelectorAll("[data-screen]").forEach((screen) => {
    screen.hidden = screen.id !== `screen-${name}`;
  });
  window.location.hash = name;
  const heading = document.querySelector(`#screen-${name} h1`);
  if (heading) heading.focus?.();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export function showMessage(message, type = "info") {
  const notice = document.getElementById("global-message");
  notice.textContent = message;
  notice.className = `notice${type === "error" ? " notice--error" : type === "success" ? " notice--success" : ""}`;
  notice.hidden = !message;
}

export function clearMessage() {
  showMessage("");
}

export function setLoading(button, loading, text) {
  if (!button) return;
  if (loading) {
    button.dataset.originalText = button.textContent;
    button.textContent = text || "Processant...";
    button.disabled = true;
  } else {
    button.textContent = button.dataset.originalText || button.textContent;
    button.disabled = false;
  }
}

export function setFieldError(inputId, message) {
  const input = document.getElementById(inputId);
  const error = document.querySelector(`[data-error-for="${inputId}"]`);
  if (input) {
    input.classList.toggle("is-invalid", Boolean(message));
    input.classList.toggle("is-valid", !message && Boolean(input.value));
    input.setAttribute("aria-invalid", message ? "true" : "false");
  }
  if (error) error.textContent = message || "";
}

export function clearFieldErrors(form) {
  form.querySelectorAll("input").forEach((input) => setFieldError(input.id, ""));
}

export function bindPasswordToggles(root = document) {
  root.querySelectorAll("[data-password-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const input = document.getElementById(button.dataset.passwordToggle);
      const visible = input.type === "text";
      input.type = visible ? "password" : "text";
      button.textContent = visible ? "Mostrar" : "Amagar";
      button.setAttribute("aria-label", visible ? "Mostra la contrasenya" : "Amaga la contrasenya");
    });
  });
}
