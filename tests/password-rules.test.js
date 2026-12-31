import test from "node:test";

import assert from "node:assert/strict";

import { evaluatePassword } from "../js/password-rules.js";

test("should return empty state for an empty password", () => {
  const result = evaluatePassword("");

  assert.equal(result.score, 0);

  assert.equal(result.strength, "empty");

  assert.deepEqual(result.checks, {
    length: false,

    uppercase: false,

    lowercase: false,

    number: false,

    special: false,
  });
});

test("should pass all requirements for a valid password", () => {
  const result = evaluatePassword("Abcdef1!");

  assert.equal(result.score, 5);

  assert.equal(result.strength, "strong");

  assert.equal(result.checks.length, true);

  assert.equal(result.checks.uppercase, true);

  assert.equal(result.checks.lowercase, true);

  assert.equal(result.checks.number, true);

  assert.equal(result.checks.special, true);
});

test("should require at least 8 characters", () => {
  const result = evaluatePassword("Ab1!");

  assert.equal(result.checks.length, false);

  assert.equal(result.strength, "weak");
});

test("should return medium strength for 3 passed criteria", () => {
  const result = evaluatePassword("abcdefgh1");

  assert.equal(result.score, 3);

  assert.equal(result.strength, "medium");
});

test("should detect lowercase letters", () => {
  const result = evaluatePassword("abcdefgh");

  assert.equal(result.checks.lowercase, true);
});

test("should detect uppercase letters", () => {
  const result = evaluatePassword("ABCDEFGH");

  assert.equal(result.checks.uppercase, true);
});

test("should detect numeric characters", () => {
  const result = evaluatePassword("12345678");

  assert.equal(result.checks.number, true);
});

test("should detect special characters", () => {
  const result = evaluatePassword("Abcdef1!");

  assert.equal(result.checks.special, true);
});

test("should not count whitespace as a special character", () => {
  const result = evaluatePassword("Abcdef1 ");

  assert.equal(result.checks.length, true);

  assert.equal(result.checks.uppercase, true);

  assert.equal(result.checks.lowercase, true);

  assert.equal(result.checks.number, true);

  assert.equal(result.checks.special, false);
});

test("should safely handle non-string input", () => {
  const result = evaluatePassword(null);

  assert.equal(result.score, 0);

  assert.equal(result.strength, "empty");
});

test("should return strong strength when 4 requirements are met and length is valid", () => {
  const result = evaluatePassword("Abcdefg1");

  assert.equal(result.score, 4);

  assert.equal(result.strength, "strong");
});
