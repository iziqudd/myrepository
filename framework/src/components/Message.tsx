interface MessageProps {
  text: string;
  ok: boolean;
}

// role="status": скринридер сам озвучивает изменения текста
export function Message({ text, ok }: MessageProps) {
  return (
    <p id="message" role="status" className={ok ? "ok" : undefined}>
      {text}
    </p>
  );
}
