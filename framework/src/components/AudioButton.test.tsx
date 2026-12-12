import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AudioButton } from "./AudioButton";

describe("AudioButton", () => {
  const play = vi.fn(() => Promise.resolve());
  const pause = vi.fn();

  beforeEach(() => {
    // jsdom не умеет воспроизводить звук, поэтому подменяем методы
    vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(play);
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(pause);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    play.mockClear();
    pause.mockClear();
  });

  it("по клику включает озвучку и меняет текст кнопки", async () => {
    render(<AudioButton />);

    await userEvent.click(screen.getByRole("button", { name: "Прослушать озвучку сайта" }));

    expect(play).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Остановить озвучку" })).toBeInTheDocument();
  });

  it("по второму клику останавливает озвучку", async () => {
    render(<AudioButton />);

    await userEvent.click(screen.getByRole("button"));
    pause.mockClear();
    await userEvent.click(screen.getByRole("button"));

    expect(pause).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Прослушать озвучку сайта" })).toBeInTheDocument();
  });
});
