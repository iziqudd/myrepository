import { useAuthStore } from "../store/authStore";

interface MenuItem {
  title: string;
  href: string;
  current?: boolean;
}

const MENU_ITEMS: MenuItem[] = [
  { title: "| Главная", href: "..." },
  { title: "Вход", href: "/", current: true },
  { title: "О нас", href: "/info.pdf" },
  { title: "Контакты", href: "..." },
  { title: "FAQ", href: "..." },
  { title: "Мы в Telegram", href: "https://t.me/lallz_4" },
];

export function Header() {
  const user = useAuthStore((state) => state.user);

  return (
    <header className="header">
      <a className="brand" href="/">
        Inframe
      </a>
      <nav className="menu" aria-label="Основная навигация">
        {MENU_ITEMS.map((item) => (
          <a key={item.title} href={item.href} aria-current={item.current ? "page" : undefined}>
            {item.title}
          </a>
        ))}
      </nav>
      {user && <span className="user">Вы вошли как {user}</span>}
    </header>
  );
}
