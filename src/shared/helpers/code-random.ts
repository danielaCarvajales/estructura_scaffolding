import { customAlphabet } from "nanoid";

const LETTERS_NUMBERS = "1234567890abcdefghijklmnñopqrstwxyzABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
const SPECIAL_CHARS = "#$%&";

/**
 * Generates a random code using a custom alphabet and a specified size.
 * @param size The length of the generated code.
 * @returns A randomly generated string with the specified size.
 */
export const codeRandom = (size: number) => {
  if (size < 2) {
    throw new Error("El tamaño debe ser al menos 2 para incluir un carácter especial");
  }

  const nanoidBase = customAlphabet(LETTERS_NUMBERS, size - 1);
  const nanoidSpecial = customAlphabet(SPECIAL_CHARS, 1);

  const base = nanoidBase();
  const special = nanoidSpecial();

  const result = (base + special)
    .split('')
    .sort(() => Math.random() - 0.5)
    .join('');

  return result;
};