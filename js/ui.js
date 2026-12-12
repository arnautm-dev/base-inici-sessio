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
  form.querySelectorAll("input, select").forEach((field) => setFieldError(field.id, ""));
}

export function bindPasswordToggles(root = document) {
  root.querySelectorAll("[data-password-toggle]").forEach((button) => {
    const input = document.getElementById(button.dataset.passwordToggle);
    const wrapper = button.closest(".password-wrap");
    const display = wrapper.querySelector("[data-password-display]");
    const displayText = display.querySelector(".password-display__text");
    const showLabel = button.getAttribute("aria-label");
    const hideLabel = showLabel.replace(/^Mostra/, "Amaga");
    let visible = false;
    let revealedIndex = -1;
    let hideTimeout;
    let characterTimeout;

    wrapper.dataset.passwordManaged = "";

    function render() {
      displayText.replaceChildren();
      Array.from(input.value).forEach((character, index) => {
        const characterDisplay = document.createElement("span");
        characterDisplay.textContent = visible || index === revealedIndex ? character : "•";
        displayText.append(characterDisplay);
      });
      displayText.style.transform = `translateX(-${input.scrollLeft}px)`;
      button.setAttribute("aria-pressed", String(visible));
      button.setAttribute("aria-label", visible ? hideLabel : showLabel);
    }

    button.addEventListener("click", () => {
      if (visible) {
        visible = false;
        clearTimeout(hideTimeout);
        clearTimeout(characterTimeout);
        revealedIndex = -1;
      } else {
        visible = true;
        clearTimeout(hideTimeout);
        hideTimeout = setTimeout(() => {
          visible = false;
          render();
        }, 3000);
      }
      render();
    });

    input.addEventListener("input", (event) => {
      clearTimeout(characterTimeout);
      revealedIndex = -1;

      if (["insertText", "insertCompositionText"].includes(event.inputType) && event.data) {
        const cursor = input.selectionStart ?? input.value.length;
        revealedIndex = Math.max(0, Array.from(input.value.slice(0, cursor)).length - 1);
        characterTimeout = setTimeout(() => {
          revealedIndex = -1;
          render();
        }, 700);
      }

      render();
    });

    input.addEventListener("scroll", render);
    render();
  });
}
