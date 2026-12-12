import { isEasterEgg, isValidPair, validate } from "./auth";
import type { Credentials, FieldName } from "./types";

const FALLING_IMAGES = [
  "/animation/fall1.png",
  "/animation/fall2.png",
  "/animation/fall3.png",
  "/animation/fall4.png",
];
const FALLING_COUNT = 25;
const LOGIN_STORAGE_KEY = "login";

const AUDIO_PLAY_TEXT = "Прослушать озвучку сайта";
const AUDIO_STOP_TEXT = "Остановить озвучку";


function getElement<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) {
    throw new Error(`Нет элемента #${id}`);
  }
  return element as T;
}

const form = getElement<HTMLFormElement>("login-form");
const loginInput = getElement<HTMLInputElement>("login");
const passInput = getElement<HTMLInputElement>("pass");
const sessionBox = getElement<HTMLInputElement>("session");
const message = getElement<HTMLParagraphElement>("message");
const audioButton = getElement<HTMLButtonElement>("btn-audio");

const submitButton = form.querySelector<HTMLButtonElement>('button[type="submit"]');
if (!submitButton) {
  throw new Error("Нет кнопки отправки формы");
}

const inputByField: Record<FieldName, HTMLInputElement> = {
  login: loginInput,
  password: passInput,
};


const savedLogin = localStorage.getItem(LOGIN_STORAGE_KEY);
if (savedLogin) {
  loginInput.value = savedLogin;
  sessionBox.checked = true;
}

function showMessage(text: string, isOk: boolean): void {
  message.textContent = text;
  message.classList.toggle("ok", isOk);
}

function markInvalid(...inputs: HTMLInputElement[]): void {
  for (const input of inputs) {
    input.setAttribute("aria-invalid", "true");
    input.classList.add("shake");
    setTimeout(() => input.classList.remove("shake"), 400);
  }
}


function startFalling(): void {
  for (let i = 0; i < FALLING_COUNT; i++) {
    const src = FALLING_IMAGES[Math.floor(Math.random() * FALLING_IMAGES.length)];
    if (!src) continue;

    const img = document.createElement("img");
    img.src = src;
    img.alt = "";
    img.className = "falling";
    img.style.left = `${Math.random() * 95}vw`;
    img.style.top = `${-50 - Math.random() * 250}px`;
    img.style.setProperty("--spin", `${Math.random() * 720 - 360}deg`);
    img.addEventListener("animationend", () => img.remove());
    document.body.append(img);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  loginInput.removeAttribute("aria-invalid");
  passInput.removeAttribute("aria-invalid");

  const credentials: Credentials = {
    login: loginInput.value.trim(),
    password: passInput.value,
  };

  if (isEasterEgg(credentials)) {
    showMessage("Oh my God, they killed Kenny!", true);
    return;
  }

  const error = validate(credentials);
  if (error) {
    markInvalid(inputByField[error.field]);
    showMessage(error.message, false);
    return;
  }

  // Имитация запроса к серверу
  submitButton.disabled = true;
  showMessage("Проверяем...", true);

  setTimeout(() => {
    submitButton.disabled = false;

    if (isValidPair(credentials)) {
      if (sessionBox.checked) {
        localStorage.setItem(LOGIN_STORAGE_KEY, credentials.login);
      } else {
        localStorage.removeItem(LOGIN_STORAGE_KEY);
      }
      showMessage("Вход выполнен. Добро пожаловать!", true);
      startFalling();
    } else {
      markInvalid(loginInput, passInput);
      showMessage("Неверный логин или пароль.", false);
    }
  }, 1000);
});


const audio = new Audio("/audio.mp3");
audio.loop = true;

let isPlaying = false;

audioButton.addEventListener("click", () => {
  if (isPlaying) {
    audio.pause();
    audioButton.textContent = AUDIO_PLAY_TEXT;
    isPlaying = false;
  } else {
    audio.play().catch((error: unknown) => {
      console.log("Браузер заблокировал воспроизведение:", error);
    });
    audioButton.textContent = AUDIO_STOP_TEXT;
    isPlaying = true;
  }
});