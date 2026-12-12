import { Falling } from "./components/Falling";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { LoginCard } from "./components/LoginCard";
import { useAuthStore } from "./store/authStore";

export function App() {
  const celebrationId = useAuthStore((state) => state.celebrationId);

  return (
    <>
      <Header />
      <main className="main">
        <LoginCard />
      </main>
      <Footer />
      {celebrationId > 0 && <Falling key={celebrationId} />}
    </>
  );
}
