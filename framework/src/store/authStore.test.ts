import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FAKE_REQUEST_DELAY, useAuthStore } from "./authStore";

const VALID = { login: "admin", password: "q123123123" };

describe("authStore.submit", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("показывает ошибку и помечает поле логина при коротком логине", () => {
    useAuthStore.getState().submit({ login: "ab", password: VALID.password }, false);

    const state = useAuthStore.getState();
    expect(state.status).toBe("error");
    expect(state.invalidFields).toEqual(["login"]);
    expect(state.errorCount).toBe(1);
  });

  it("переходит в loading, а потом в success при верных данных", () => {
    useAuthStore.getState().submit(VALID, false);
    expect(useAuthStore.getState().status).toBe("loading");

    vi.advanceTimersByTime(FAKE_REQUEST_DELAY);

    const state = useAuthStore.getState();
    expect(state.status).toBe("success");
    expect(state.user).toBe("admin");
    expect(state.celebrationId).toBe(1);
  });

  it("помечает оба поля при неверной паре", () => {
    useAuthStore.getState().submit({ login: "admin", password: "wrong12345" }, false);
    vi.advanceTimersByTime(FAKE_REQUEST_DELAY);

    const state = useAuthStore.getState();
    expect(state.status).toBe("error");
    expect(state.invalidFields).toEqual(["login", "password"]);
    expect(state.user).toBeNull();
  });

  it("запоминает логин, если включена галочка", () => {
    useAuthStore.getState().submit(VALID, true);
    vi.advanceTimersByTime(FAKE_REQUEST_DELAY);

    expect(localStorage.getItem("login")).toBe("admin");
  });

  it("не запоминает логин, если галочка выключена", () => {
    localStorage.setItem("login", "admin");
    useAuthStore.getState().submit(VALID, false);
    vi.advanceTimersByTime(FAKE_REQUEST_DELAY);

    expect(localStorage.getItem("login")).toBeNull();
  });

  it("показывает пасхалку без входа", () => {
    useAuthStore.getState().submit({ login: "Kenny", password: "McCormick" }, false);

    const state = useAuthStore.getState();
    expect(state.message).toBe("Oh my God, they killed Kenny!");
    expect(state.user).toBeNull();
  });
});
