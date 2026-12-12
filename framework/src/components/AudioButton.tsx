import { useEffect, useState } from "react";
import { Button } from "./Button";

const PLAY_TEXT = "Прослушать озвучку сайта";
const STOP_TEXT = "Остановить озвучку";

export function AudioButton() {
  const [audio] = useState(() => {
    const element = new Audio("/audio.mp3");
    element.loop = true;
    return element;
  });
  const [isPlaying, setIsPlaying] = useState(false);

  // При уходе со страницы останавливаем звук
  useEffect(() => () => audio.pause(), [audio]);

  const toggle = () => {
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch((error: unknown) => {
        console.log("Браузер заблокировал воспроизведение:", error);
      });
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <Button id="btn-audio" variant="audio" onClick={toggle}>
      {isPlaying ? STOP_TEXT : PLAY_TEXT}
    </Button>
  );
}
