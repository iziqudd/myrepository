import { AuthForm } from "./AuthForm";
import { Button, LinkButton } from "./Button";
import { Divider } from "./Divider";

export function LoginCard() {
  return (
    <section className="card">
      <h1 className="logo">Inframe</h1>

      <LinkButton href="...">Вход через соцсети</LinkButton>

      <Divider>или</Divider>

      <AuthForm />

      <Divider>нет аккаунта?</Divider>

      <Button>Создать аккаунт</Button>
    </section>
  );
}
