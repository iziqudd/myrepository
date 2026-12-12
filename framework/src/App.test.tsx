import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App";
import { FALLING_COUNT } from "./components/Falling";
import { FAKE_REQUEST_DELAY } from "./store/authStore";

describe("App", () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("собирает страницу: шапка, форма, подвал", () => {
    render(<App />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Inframe" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Войти" })).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("после успешного входа показывает пользователя в шапке и запускает анимацию", async () => {
    const user = userEvent.setup({ delay: null });
    const { container } = render(<App />);

    await user.type(screen.getByLabelText("Логин"), "admin");
    await user.type(screen.getByLabelText("Пароль"), "q123123123");
    await user.click(screen.getByRole("button", { name: "Войти" }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(FAKE_REQUEST_DELAY);
    });

    expect(screen.getByText("Вы вошли как admin")).toBeInTheDocument();
    expect(container.ownerDocument.querySelectorAll("img.falling")).toHaveLength(FALLING_COUNT);
  });
});
