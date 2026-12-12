import { act, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useAuthStore } from "../store/authStore";
import { Header } from "./Header";

describe("Header", () => {
  it("показывает навигацию и отмечает текущую страницу", () => {
    render(<Header />);

    expect(screen.getByRole("navigation", { name: "Основная навигация" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Вход" })).toHaveAttribute("aria-current", "page");
  });

  it("не показывает пользователя, пока никто не вошёл", () => {
    render(<Header />);

    expect(screen.queryByText(/Вы вошли как/)).not.toBeInTheDocument();
  });

  it("показывает имя пользователя после входа", () => {
    render(<Header />);

    act(() => {
      useAuthStore.setState({ user: "admin" });
    });

    expect(screen.getByText("Вы вошли как admin")).toBeInTheDocument();
  });
});
