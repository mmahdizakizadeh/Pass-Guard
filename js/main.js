import { initializePasswordChecker } from "./password-checker.js";

import { initializePasswordVisibility } from "./password-visibility.js";

function initializeApp() {
  initializePasswordChecker();

  initializePasswordVisibility();
}

initializeApp();
