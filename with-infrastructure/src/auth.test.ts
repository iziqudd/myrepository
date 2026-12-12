import { describe, expect, it } from "vitest";
import { isEasterEgg, isValidPair, validate } from "./auth";

describe("validate", () => {
  it("отклоняет короткий логин", () => {
    expect(validate({ login: "ab", password: "q123123123" })?.field).toBe("login");
  });

  it("отклоняет короткий пароль", () => {
    expect(validate({ login: "admin", password: "q1" })?.field).toBe("password");
  });

  it("отклоняет пароль без цифры", () => {
    expect(validate({ login: "admin", password: "qwertyuiop" })?.field).toBe("password");
  });

  it("отклоняет пароль без буквы", () => {
    expect(validate({ login: "admin", password: "12345678" })?.field).toBe("password");
  });

  it("принимает корректные данные", () => {
    expect(validate({ login: "admin", password: "q123123123" })).toBeNull();
  });
});

describe("isValidPair", () => {
  it("принимает верную пару", () => {
    expect(isValidPair({ login: "admin", password: "q123123123" })).toBe(true);
  });

  it("отклоняет неверный пароль", () => {
    expect(isValidPair({ login: "admin", password: "wrong12345" })).toBe(false);
  });

  it("отклоняет неверный логин", () => {
    expect(isValidPair({ login: "user", password: "q123123123" })).toBe(false);
  });
});

describe("isEasterEgg", () => {
  it("пасхалочка", () => {
    expect(isEasterEgg({ login: "Kenny", password: "McCormick" })).toBe(true);
  });

  it("не срабатывает на другие данные", () => {
    expect(isEasterEgg({ login: "kenny", password: "McCormick" })).toBe(false);
  });
});
