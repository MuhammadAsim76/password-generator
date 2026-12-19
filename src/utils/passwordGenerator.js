export const DEFAULT_LENGTH = 20;
export const MIN_LENGTH = 8;
export const MAX_LENGTH = 100;
export const METER_BITS = 128;

export const CHARACTER_OPTIONS = [
  { key: "uppercase", title: "Uppercase", detail: "A–Z", characters: "ABCDEFGHIJKLMNOPQRSTUVWXYZ" },
  { key: "lowercase", title: "Lowercase", detail: "a–z", characters: "abcdefghijklmnopqrstuvwxyz" },
  { key: "numbers", title: "Numbers", detail: "0–9", characters: "0123456789" },
  { key: "symbols", title: "Symbols", detail: "!@#$", characters: "!@#$%^&*()-_=+[]{};:,.<>?" },
];

export const DEFAULT_OPTIONS = {
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: true,
};

const SCRAMBLE_CHARACTERS =
  "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%&*?";

const STRENGTH_LEVELS = [
  { label: "Weak", tone: "var(--strength-weak)" },
  { label: "Fair", tone: "var(--strength-fair)" },
  { label: "Strong", tone: "var(--strength-strong)" },
  { label: "Very strong", tone: "var(--strength-best)" },
];

export function getCharacterPool(options) {
  return CHARACTER_OPTIONS
    .filter(({ key }) => options[key])
    .map(({ characters }) => characters)
    .join("");
}

function getSecureIndex(max) {
  const range = 0x100000000;
  const limit = range - (range % max);
  const value = new Uint32Array(1);

  do {
    window.crypto.getRandomValues(value);
  } while (value[0] >= limit);

  return value[0] % max;
}

export function createPassword(length, options) {
  const pool = getCharacterPool(options);
  if (!pool) return "";

  return Array.from({ length }, () => pool[getSecureIndex(pool.length)]).join(
    "",
  );
}

export function getPasswordStrength(length, characterPoolLength) {
  const bits = Math.round(length * Math.log2(characterPoolLength || 1));
  const level = bits >= 100 ? 4 : bits >= 75 ? 3 : bits >= 50 ? 2 : 1;
  const percent = Math.max(4, Math.min(100, (bits / METER_BITS) * 100));

  return { ...STRENGTH_LEVELS[level - 1], level, bits, percent };
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scramble(password, settled) {
  const noise = Array.from(
    { length: password.length - settled },
    () =>
      SCRAMBLE_CHARACTERS[
        Math.floor(Math.random() * SCRAMBLE_CHARACTERS.length)
      ],
  ).join("");

  return password.slice(0, settled) + noise;
}

export function getCharacterClass(character) {
  if (/\d/.test(character)) return "ch ch--num";
  if (/[a-z]/i.test(character)) return "ch";
  return "ch ch--sym";
}
