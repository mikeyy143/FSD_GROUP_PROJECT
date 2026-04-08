export function validateRequiredFields(values) {
  return Object.values(values).every((value) => String(value || "").trim());
}

