import { useState, type SubmitEventHandler } from "react";
import { loadSavedLogin } from "../storage";
import { useAuthStore } from "../store/authStore";
import { Button } from "./Button";
import { Checkbox } from "./Checkbox";
import { Message } from "./Message";
import { TextField } from "./TextField";

export function AuthForm() {
  // Значения полей нужны только этому компоненту, поэтому они в обычном useState
  const [login, setLogin] = useState(() => loadSavedLogin() ?? "");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(() => loadSavedLogin() !== null);

  // Результат проверки нужен и другим компонентам (шапке, анимации), поэтому он в хранилище
  const status = useAuthStore((state) => state.status);
  const message = useAuthStore((state) => state.message);
  const messageOk = useAuthStore((state) => state.messageOk);
  const invalidFields = useAuthStore((state) => state.invalidFields);
  const errorCount = useAuthStore((state) => state.errorCount);
  const submit = useAuthStore((state) => state.submit);

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    submit({ login: login.trim(), password }, remember);
  };

  return (
    <form id="login-form" noValidate onSubmit={handleSubmit}>
      <TextField
        id="login"
        label="Логин"
        autoComplete="username"
        value={login}
        onChange={(event) => setLogin(event.target.value)}
        invalid={invalidFields.includes("login")}
        shakeKey={errorCount}
      />
      <TextField
        id="pass"
        label="Пароль"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        invalid={invalidFields.includes("password")}
        shakeKey={errorCount}
      />

      <Checkbox
        id="session"
        label="Сохранять сессию"
        checked={remember}
        onChange={(event) => setRemember(event.target.checked)}
      />

      <Message text={message} ok={messageOk} />

      <Button type="submit" variant="main" disabled={status === "loading"}>
        Войти
      </Button>
    </form>
  );
}
