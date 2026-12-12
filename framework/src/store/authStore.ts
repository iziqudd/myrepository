import { create } from "zustand";
import { isEasterEgg, isValidPair, validate } from "../auth";
import { saveLogin } from "../storage";
import type { AuthStatus, Credentials, FieldName } from "../types";

// Имитация запроса к серверу, мс
export const FAKE_REQUEST_DELAY = 1000;

interface AuthState {
  status: AuthStatus;
  message: string;
  messageOk: boolean;
  invalidFields: FieldName[];
  /** Счётчик ошибок: по нему поля понимают, что нужно снова «дрогнуть» */
  errorCount: number;
  /** Имя вошедшего пользователя (нужно шапке) */
  user: string | null;
  /** Номер запуска анимации после успешного входа */
  celebrationId: number;
  submit: (credentials: Credentials, remember: boolean) => void;
}

export const useAuthStore = create<AuthState>()((set, get) => ({
  status: "idle",
  message: "",
  messageOk: false,
  invalidFields: [],
  errorCount: 0,
  user: null,
  celebrationId: 0,

  submit: (credentials, remember) => {
    if (isEasterEgg(credentials)) {
      set({
        status: "idle",
        message: "Oh my God, they killed Kenny!",
        messageOk: true,
        invalidFields: [],
      });
      return;
    }

    const error = validate(credentials);
    if (error) {
      set({
        status: "error",
        message: error.message,
        messageOk: false,
        invalidFields: [error.field],
        errorCount: get().errorCount + 1,
      });
      return;
    }

    set({ status: "loading", message: "Проверяем...", messageOk: true, invalidFields: [] });

    setTimeout(() => {
      if (isValidPair(credentials)) {
        saveLogin(credentials.login, remember);
        set({
          status: "success",
          message: "Вход выполнен. Добро пожаловать!",
          messageOk: true,
          user: credentials.login,
          celebrationId: get().celebrationId + 1,
        });
      } else {
        set({
          status: "error",
          message: "Неверный логин или пароль.",
          messageOk: false,
          invalidFields: ["login", "password"],
          errorCount: get().errorCount + 1,
        });
      }
    }, FAKE_REQUEST_DELAY);
  },
}));
