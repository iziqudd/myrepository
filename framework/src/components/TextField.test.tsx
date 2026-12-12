import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TextField } from "./TextField";

describe("TextField", () => {
  it("связывает поле с подписью и использует её как подсказку", () => {
    render(<TextField id="login" label="Логин" />);

    const input = screen.getByLabelText("Логин");
    expect(input).toHaveAttribute("placeholder", "Логин");
  });

  it("не помечает поле ошибкой по умолчанию", () => {
    render(<TextField id="login" label="Логин" />);

    expect(screen.getByLabelText("Логин")).not.toHaveAttribute("aria-invalid");
  });

  it("помечает поле как некорректное", () => {
    render(<TextField id="login" label="Логин" invalid />);

    expect(screen.getByLabelText("Логин")).toHaveAttribute("aria-invalid", "true");
  });

  it("добавляет класс дрожания при ошибке", () => {
    render(<TextField id="login" label="Логин" invalid shakeKey={1} />);

    expect(screen.getByLabelText("Логин")).toHaveClass("shake");
  });
});
