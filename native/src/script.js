const form = document.getElementById("login-form");
const message = document.getElementById("message");
const userLabel = document.getElementById("user");
const button = form.querySelector("button");

const VALID_LOGIN = "admin";
const VALID_PASSWORD = "q123123123";


// Файлы из анимации
const FALLING_IMAGES = ["animation/fall1.png", "animation/fall2.png", "animation/fall3.png", "animation/fall4.png"];
const FALLING_COUNT = 25;

//запоминаем только логин, пароль не храним
const savedLogin = localStorage.getItem("login");

if (savedLogin) {
    form.login.value = savedLogin;
    form.session.checked = true;
}

function showMessage(text, isOk) {
    message.textContent = text;
    message.classList.toggle("ok", isOk);
}

function markInvalid(...inputs) {
    for (const input of inputs) {
        input.setAttribute("aria-invalid", "true");
        input.classList.add("shake");
        setTimeout(() => input.classList.remove("shake"), 400);
    }
}

// Сыплем картинки сверху вниз, каждая падает 3 секунды (см. .falling в style.css)
function startFalling() {
    for (let i = 0; i < FALLING_COUNT; i++) {
        const img = document.createElement("img");
        img.src = FALLING_IMAGES[Math.floor(Math.random() * FALLING_IMAGES.length)];
        img.alt = "";
        img.className = "falling";
        img.style.left = Math.random() * 95 + "vw";
        img.style.top = -50 - Math.random() * 250 + "px";
        img.style.setProperty("--spin", Math.random() * 720 - 360 + "deg");
        img.addEventListener("animationend", () => img.remove());
        document.body.append(img);
    }
}

function validate(login, pass) {
    if (login.length < 3) return "Логин: минимум 3 символа.";
    if (pass.length < 8) return "Пароль: минимум 8 символов.";
    if (!/[a-zа-я]/i.test(pass) || !/\d/.test(pass)) return "В пароле нужны буква и цифра.";
    return "";
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.login.removeAttribute("aria-invalid");
    form.pass.removeAttribute("aria-invalid");

    const login = form.login.value.trim();
    const pass = form.pass.value;
    if (login === "Kenny" && pass === "McCormick") 
    {
        showMessage("Oh my God, they killed Kenny!", true);
        return;
    }
    const error = validate(login, pass);

    if (error) {
        markInvalid(login.length < 3 ? form.login : form.pass);
        showMessage(error, false);
        return;
    }

    // Имитация запроса к серверу
    button.disabled = true;
    showMessage("Проверяем...", true);

    setTimeout(() => {
        button.disabled = false;

        if (login === VALID_LOGIN && pass === VALID_PASSWORD) {
            if (form.session.checked) {
                localStorage.setItem("login", login);
            } else {
                localStorage.removeItem("login");
            }
            showMessage("Вход выполнен. Добро пожаловать!", true);
            startFalling();
            userLabel.textContent = "Вы вошли как " + login;
        } else {
            markInvalid(form.login, form.pass);
            showMessage("Неверный логин или пароль.", false);
        }
    }, 1000);
});

// Озвучка
const btnAudio = document.getElementById("btn-audio");
const audio = new Audio("audio.mp3");
audio.loop = true; 

let isPlaying = false;

btnAudio.addEventListener("click", () => {
  if (isPlaying) {
    audio.pause();
    btnAudio.textContent = "Прослушать озвучку сайта";
    isPlaying = false;
  } else {
    audio.play().catch(err => {
      console.log("Браузер заблокировал воспроизведение:", err);
    });
    btnAudio.textContent = "Остановить озвучку";
    isPlaying = true;
  }
});