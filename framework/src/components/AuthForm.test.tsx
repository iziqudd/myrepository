import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FAKE_REQUEST_DELAY } from "../store/authStore";
import { AuthForm } from "./AuthForm";

function setup() {
  const user = userEvent.setup({ delay: null });
  render(<AuthForm />);
  return {
    user,
    login: screen.getByLabelText("Логин"),
    password: screen.getByLabelText("Пароль"),
    remember: screen.getByLabelText("Сохранять сессию"),
    submit: screen.getByRole("button", { name: "Войти" }),
  };
}

async function waitForFakeRequest() {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(FAKE_REQUEST_DELAY);
  });
}

describe("AuthForm", () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("показывает ошибку и помечает поле при коротком логине", async () => {
    const { user, login, password, submit } = setup();

    await user.type(login, "ab");
    await user.type(password, "q123123123");
    await user.click(submit);

    expect(screen.getByRole("status")).toHaveTextContent("Логин: минимум 3 символа.");
    expect(login).toHaveAttribute("aria-invalid", "true");
  });

  it("показывает ошибку при коротком пароле", async () => {
    const { user, login, password, submit } = setup();

    await user.type(login, "admin");
    await user.type(password, "q1");
    await user.click(submit);

    expect(screen.getByRole("status")).toHaveTextContent("Пароль: минимум 8 символов.");
    expect(password).toHaveAttribute("aria-invalid", "true");
  });

  it("входит с верными данными и блокирует кнопку на время проверки", async () => {
    const { user, login, password, submit } = setup();

    await user.type(login, "admin");
    await user.type(password, "q123123123");
    await user.click(submit);

    expect(screen.getByRole("status")).toHaveTextContent("Проверяем...");
    expect(submit).toBeDisabled();

    await waitForFakeRequest();

    expect(screen.getByRole("status")).toHaveTextContent("Вход выполнен. Добро пожаловать!");
    expect(submit).toBeEnabled();
  });

  it("отклоняет неверный пароль", async () => {
    const { user, login, password, submit } = setup();

    await user.type(login, "admin");
    await user.type(password, "wrong12345");
    await user.click(submit);
    await waitForFakeRequest();

    expect(screen.getByRole("status")).toHaveTextContent("Неверный логин или пароль.");
    expect(login).toHaveAttribute("aria-invalid", "true");
    expect(password).toHaveAttribute("aria-invalid", "true");
  });

  it("показывает пасхалку", async () => {
    const { user, login, password, submit } = setup();

    await user.type(login, "Kenny");
    await user.type(password, "McCormick");
    await user.click(submit);

    expect(screen.getByRole("status")).toHaveTextContent("Oh my God, they killed Kenny!");
  });

  it("запоминает логин при включённой галочке", async () => {
    const { user, login, password, remember, submit } = setup();

    await user.type(login, "admin");
    await user.type(password, "q123123123");
    await user.click(remember);
    await user.click(submit);
    await waitForFakeRequest();

    expect(localStorage.getItem("login")).toBe("admin");
  });

  it("подставляет сохранённый логин и включает галочку", () => {
    localStorage.setItem("login", "admin");
    const { login, remember } = setup();

    expect(login).toHaveValue("admin");
    expect(remember).toBeChecked();
  });
});
