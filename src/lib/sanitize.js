import validator from "validator";

export function sanitizeText(value) {
  if (typeof value !== "string") {
    return "";
  }

  return validator.escape(value.trim());
}