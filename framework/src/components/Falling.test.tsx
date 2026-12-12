import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FALLING_COUNT, Falling } from "./Falling";

describe("Falling", () => {
  it("рисует нужное количество картинок", () => {
    const { container } = render(<Falling />);

    expect(container.querySelectorAll("img.falling")).toHaveLength(FALLING_COUNT);
  });

  it("убирает картинку, когда её анимация закончилась", () => {
    const { container } = render(<Falling />);
    const first = container.querySelector("img.falling");
    if (!first) throw new Error("Нет картинок");

    fireEvent.animationEnd(first);

    expect(container.querySelectorAll("img.falling")).toHaveLength(FALLING_COUNT - 1);
  });
});
