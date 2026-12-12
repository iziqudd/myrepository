const LOGIN_STORAGE_KEY = "login";

// Запоминаем только логин, пароль не храним
export function loadSavedLogin(): string | null {
  return localStorage.getItem(LOGIN_STORAGE_KEY);
}

export function saveLogin(login: string, remember: boolean): void {
  if (remember) {
    localStorage.setItem(LOGIN_STORAGE_KEY, login);
  } else {
    localStorage.removeItem(LOGIN_STORAGE_KEY);
  }
}
