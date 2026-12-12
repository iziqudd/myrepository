import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button, LinkButton } from "./Button";

describe("Button", () => {
  it("вызывает обработчик клика", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Нажми</Button>);

    await userEvent.click(screen.getByRole("button", { name: "Нажми" }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("применяет класс варианта", () => {
    render(<Button variant="main">Главная</Button>);

    expect(screen.getByRole("button")).toHaveClass("btn", "btn-main");
  });

  it("по умолчанию имеет тип button, а не submit", () => {
    render(<Button>Кнопка</Button>);

    expect(screen.getByRole("button")).toHaveAttribute("type", "button");
  });

  it("не реагирует на клик, когда отключена", async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Нельзя
      </Button>,
    );

    await userEvent.click(screen.getByRole("button"));

    expect(onClick).not.toHaveBeenCalled();
  });
});

describe("LinkButton", () => {
  it("рисует ссылку с нужным адресом", () => {
    render(<LinkButton href="/info.pdf">О нас</LinkButton>);

    expect(screen.getByRole("link", { name: "О нас" })).toHaveAttribute("href", "/info.pdf");
  });
});
