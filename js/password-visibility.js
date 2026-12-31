export function initializePasswordVisibility() {
  const passwordInput = document.getElementById("password");

  const visibilityButton = document.getElementById(
    "toggle-password-visibility",
  );

  if (!passwordInput || !visibilityButton) {
    return;
  }

  const showIcon = visibilityButton.querySelector("[data-icon-show]");

  const hideIcon = visibilityButton.querySelector("[data-icon-hide]");

  if (!showIcon || !hideIcon) {
    return;
  }

  function togglePasswordVisibility() {
    const isCurrentlyVisible = passwordInput.type === "text";

    const shouldShowPassword = !isCurrentlyVisible;

    passwordInput.type = shouldShowPassword ? "text" : "password";

    visibilityButton.setAttribute("aria-pressed", String(shouldShowPassword));

    visibilityButton.setAttribute(
      "aria-label",
      shouldShowPassword ? "Hide password" : "Show password",
    );

    showIcon.hidden = shouldShowPassword;

    hideIcon.hidden = !shouldShowPassword;
  }

  visibilityButton.addEventListener("click", togglePasswordVisibility);
}
