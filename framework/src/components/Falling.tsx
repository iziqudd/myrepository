import { useState, type CSSProperties } from "react";

const FALLING_IMAGES = [
  "/animation/fall1.png",
  "/animation/fall2.png",
  "/animation/fall3.png",
  "/animation/fall4.png",
];
export const FALLING_COUNT = 25;

interface Piece {
  id: number;
  src: string;
  style: CSSProperties;
}

function createPieces(): Piece[] {
  return Array.from({ length: FALLING_COUNT }, (_, id) => ({
    id,
    src: FALLING_IMAGES[id % FALLING_IMAGES.length] ?? "",
    style: {
      left: `${Math.random() * 95}vw`,
      top: `${-50 - Math.random() * 250}px`,
      "--spin": `${Math.random() * 720 - 360}deg`,
    } as CSSProperties,
  }));
}

// Картинки падают сверху вниз; каждая удаляется, когда её анимация закончилась.
// Чтобы запустить анимацию заново, родитель меняет key.
export function Falling() {
  const [pieces, setPieces] = useState(createPieces);

  return (
    <>
      {pieces.map((piece) => (
        <img
          key={piece.id}
          className="falling"
          src={piece.src}
          alt=""
          style={piece.style}
          onAnimationEnd={() => setPieces((current) => current.filter((p) => p.id !== piece.id))}
        />
      ))}
    </>
  );
}
