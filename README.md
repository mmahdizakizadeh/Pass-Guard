# Pass Guard

A client-side password strength checker built with HTML, CSS, and vanilla JavaScript.

Pass Guard evaluates password requirements in real time and provides visual feedback to help users understand basic password strength criteria.

## Overview

Pass Guard is a lightweight browser-based tool that checks password requirements without sending password values to a backend service.

It uses a modular JavaScript architecture and a responsive interface.

## Features

- Real-time password evaluation.
- Password visibility toggle.
- Minimum length validation.
- Uppercase letter detection.
- Lowercase letter detection.
- Numeric character detection.
- Special character detection.
- Visual password strength indicator.
- Responsive user interface.
- Accessible input controls.
- Modular JavaScript architecture.
- Automated unit tests.

## Password Requirements

Pass Guard evaluates five criteria:

| Requirement       | Description                                             |
| ----------------- | ------------------------------------------------------- |
| Minimum Length    | At least 8 characters                                   |
| Uppercase         | At least one uppercase letter (A-Z)                     |
| Lowercase         | At least one lowercase letter (a-z)                     |
| Number            | At least one number (0-9)                               |
| Special Character | At least one non-alphanumeric, non-whitespace character |

## Strength Levels

The application evaluates the number of satisfied requirements and applies the following status rules:

| Status        | Condition                                             |
| ------------- | ----------------------------------------------------- |
| Not Evaluated | No password entered                                   |
| Weak          | Minimum length not met or 2 or fewer requirements met |
| Medium        | 3 requirements met                                    |
| Strong        | Minimum length met and at least 4 requirements met    |

This is a rule-based indicator, not a password entropy measurement or a guarantee of security.

## Technologies

- HTML5
- CSS3
- JavaScript (ES Modules)
- Node.js built-in test runner
- GitHub Actions

## Project Structure

```text
Pass-Guard/
│
├── .github/
│   ├── workflows/
│   │   └── quality-checks.yml
│   │
│   └── pull_request_template.md
│
├── css/
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   └── responsive.css
│
├── js/
│   ├── main.js
│   ├── password-rules.js
│   ├── password-checker.js
│   └── password-visibility.js
│
├── tests/
│   └── password-rules.test.js
│
├── index.html
├── package.json
├── .gitignore
├── .editorconfig
└── README.md
```s
