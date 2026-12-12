import type { Credentials, ValidationError } from "./types";

const VALID_CREDENTIALS: Credentials = { login: "admin", password: "q123123123" };

export function validate({ login, password }: Credentials): ValidationError | null {
  if (login.length < 3) {
    return { field: "login", message: "Логин: минимум 3 символа." };
  }
  if (password.length < 8) {
    return { field: "password", message: "Пароль: минимум 8 символов." };
  }
  if (!/[a-zа-я]/i.test(password) || !/\d/.test(password)) {
    return { field: "password", message: "В пароле нужны буква и цифра." };
  }
  return null;
}

export const isValidPair = ({ login, password }: Credentials): boolean =>
  login === VALID_CREDENTIALS.login && password === VALID_CREDENTIALS.password;

export const isEasterEgg = ({ login, password }: Credentials): boolean =>
  login === "Kenny" && password === "McCormick";
