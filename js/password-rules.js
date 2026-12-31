export function evaluatePassword(password) {
  const value = typeof password === "string" ? password : "";

  const checks = {
    length: value.length >= 8,

    uppercase: /[A-Z]/.test(value),

    lowercase: /[a-z]/.test(value),

    number: /[0-9]/.test(value),

    special: /[^A-Za-z0-9\s]/.test(value),
  };

  const score = Object.values(checks).filter(Boolean).length;

  let strength = "weak";

  if (value.length === 0) {
    strength = "empty";
  } else if (!checks.length || score <= 2) {
    strength = "weak";
  } else if (score === 3) {
    strength = "medium";
  } else {
    strength = "strong";
  }

  return {
    checks,

    score,

    strength,
  };
}
