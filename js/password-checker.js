import { evaluatePassword } from "./password-rules.js";export function initializePasswordChecker() {
  const passwordInput = document.getElementById("password");

  const passwordStatus = document.getElementById("password-strength");

  const strengthLabel = document.getElementById("strength-label");

  const criteriaCount = document.getElementById("criteria-count");

  const strengthMeter = document.querySelector(".strength-meter");

  const strengthMeterFill = document.getElementById("strength-meter-fill");

  if (
    !passwordInput ||
    !passwordStatus ||
    !strengthLabel ||
    !criteriaCount ||
    !strengthMeter ||
    !strengthMeterFill
  ) {
    return;
  }

  const requirementElements = new Map(
    Array.from(document.querySelectorAll("[data-rule]")).map((element) => [
      element.dataset.rule,

      element,
    ]),
  );

  const strengthLabels = {
    empty: "Not evaluated",

    weak: "Weak",

    medium: "Medium",

    strong: "Strong",
  };

  const totalCriteria = 5;

 
  function updateRequirements(checks) {
    Object.entries(checks).forEach(([rule, isValid]) => {
      const element = requirementElements.get(rule);

      if (!element) {
        return;
      }

      element.classList.toggle("is-valid", isValid);

      const statusElement = element.querySelector("[data-rule-status]");

      if (statusElement) {
        statusElement.textContent = isValid ? "Met" : "Not met";
      }
    });
  }

 
  function updateStrength(result) {
    const { score, strength } = result;

    passwordStatus.dataset.strength = strength;

    strengthLabel.textContent = strengthLabels[strength];

    criteriaCount.textContent = `${score} of ${totalCriteria} met`;

    const progressPercentage = (score / totalCriteria) * 100;

    strengthMeterFill.style.width = `${progressPercentage}%`;

    strengthMeter.setAttribute("aria-valuenow", String(score));

    strengthMeter.setAttribute(
      "aria-valuetext",
      `${score} of ${totalCriteria} requirements met`,
    );
  }


  function handlePasswordInput() {
    const result = evaluatePassword(passwordInput.value);

    updateRequirements(result.checks);

    updateStrength(result);
  }

 
  passwordInput.addEventListener("input", handlePasswordInput);

  handlePasswordInput();
}
