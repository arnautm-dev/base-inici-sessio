export function trimValue(value) {
  return value.trim().replace(/\s+/g, " ");
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email);
}

export function isValidUsername(username) {
  return /^[A-Za-z0-9._]{3,30}$/.test(username);
}

export function getPasswordError(password) {
  if (!password) return "La contrasenya és obligatòria.";
  if (password.length < 8) return "Ha de tenir almenys 8 caràcters.";
  if (!/[A-Z]/.test(password)) return "Ha d'incloure almenys una majúscula.";
  if (!/[a-z]/.test(password)) return "Ha d'incloure almenys una minúscula.";
  if (!/[0-9]/.test(password)) return "Ha d'incloure almenys un número.";
  return "";
}

export function validateLogin(values) {
  const errors = {};
  if (!values.email) errors.email = "El correu electrònic o usuari és obligatori.";
  else if (!isValidEmail(values.email) && !isValidUsername(values.email)) {
    errors.email = "Introdueix un correu vàlid o un nom d'usuari vàlid.";
  }
  if (!values.password) errors.password = "La contrasenya és obligatòria.";
  return errors;
}

export function validateSignup(values) {
  const errors = {};
  const fullName = trimValue(values.fullName);
  if (!fullName) errors.fullName = "El nom i cognoms són obligatoris.";
  if (!values.username) errors.username = "El nom d'usuari és obligatori.";
  else if (!isValidUsername(values.username)) errors.username = "Utilitza 3–30 lletres, números, punts o guions baixos.";
  if (!values.email) errors.email = "El correu electrònic és obligatori.";
  else if (!isValidEmail(values.email)) errors.email = "Introdueix un correu vàlid.";
  if (!values.birthDate) errors.birthDate = "La data de naixement és obligatòria.";
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(values.birthDate) ||
    Number.isNaN(Date.parse(`${values.birthDate}T00:00:00`)) ||
    values.birthDate > new Date().toISOString().slice(0, 10)) {
    errors.birthDate = "Introdueix una data de naixement vàlida.";
  }
  if (!values.gender) errors.gender = "Selecciona una opció de gènere.";
  if (values.phone && values.phone.length > 30) errors.phone = "El telèfon és massa llarg.";
  if (!values.country?.trim()) errors.country = "El país és obligatori.";
  const passwordError = getPasswordError(values.password);
  if (passwordError) errors.password = passwordError;
  if (!values.passwordConfirm) errors.passwordConfirm = "Confirma la contrasenya.";
  else if (values.password !== values.passwordConfirm) errors.passwordConfirm = "Les contrasenyes no coincideixen.";
  return errors;
}

export function validateProfile(values) {
  const errors = {};
  if (!trimValue(values.fullName)) errors.fullName = "El nom i cognoms són obligatoris.";
  if (!values.birthDate) errors.birthDate = "La data de naixement és obligatòria.";
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(values.birthDate) ||
    Number.isNaN(Date.parse(`${values.birthDate}T00:00:00`)) ||
    values.birthDate > new Date().toISOString().slice(0, 10)) {
    errors.birthDate = "Introdueix una data de naixement vàlida.";
  }
  if (!values.gender) errors.gender = "Selecciona una opció de gènere.";
  if (values.phone && values.phone.length > 30) errors.phone = "El telèfon és massa llarg.";
  if (!values.country?.trim()) errors.country = "El país és obligatori.";
  return errors;
}

export function validatePasswordReset(values) {
  const errors = {};
  const passwordError = getPasswordError(values.password);
  if (passwordError) errors.password = passwordError;
  if (!values.passwordConfirm) errors.passwordConfirm = "Confirma la contrasenya.";
  else if (values.password !== values.passwordConfirm) errors.passwordConfirm = "Les contrasenyes no coincideixen.";
  return errors;
}
