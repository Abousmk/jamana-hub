/** Rules of the join form, shared by the page and by the route that sends it. */

export const CHOICES = ["etudes", "carriere", "projet", "entreprise"];

export const LIMITS = {
  name: 100,
  email: 254,
  phone: 40,
  social: 120,
  message: 2000,
};

/** Hidden field that people never see. Only scripts fill it in. */
export const TRAP = "jamana_ref";

const EMAIL = /^[^\s@<>()[\],;:"\\]+@[^\s@<>()[\],;:"\\]+\.[^\s@.<>()[\],;:"\\]{2,}$/;
const PHONE = /^[\d\s+().\-/]*(?:(?:x|ext\.?|poste)\s*\d+)?$/i;

const text = (value) => (typeof value === "string" ? value : "");
const line = (value) => text(value).replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").trim();
const block = (value) =>
  text(value)
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f]+/g, " ")
    .trim();

/**
 * Cleans the values and lists what is wrong with them, by field.
 * @returns {{ values: Record<string, string>, errors: Record<string, string> }}
 */
export function checkJoinRequest(input) {
  const values = {
    name: line(input?.name),
    email: line(input?.email),
    building: CHOICES.includes(input?.building) ? input.building : "",
    phone: line(input?.phone),
    social: line(input?.social),
    message: block(input?.message),
  };
  const errors = {};

  if (values.name.length < 2) errors.name = "nameMissing";
  if (!values.email) errors.email = "emailMissing";
  else if (!EMAIL.test(values.email)) errors.email = "emailInvalid";
  if (!values.building) errors.building = "buildingMissing";
  if (values.phone && (!PHONE.test(values.phone) || values.phone.replace(/\D/g, "").length < 7)) {
    errors.phone = "phoneInvalid";
  }
  for (const [field, max] of Object.entries(LIMITS)) {
    if (values[field].length > max) errors[field] = "tooLong";
  }

  return { values, errors };
}
