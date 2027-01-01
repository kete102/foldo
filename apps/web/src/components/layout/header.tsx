import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/layout/container";
import { MainNavigation } from "@/components/layout/navigation/main-navigation";

function Header() {
  return (
    <header
      className="
        sticky top-0 z-20
        border-b border-border
        bg-background
      "
    >
      <Container
        size="page"
        className="
          grid h-header
          grid-cols-[1fr_auto]
          items-center
        "
      >
        <Logo className="justify-self-start" />
        <MainNavigation />
      </Container>
    </header>
  );
}

export { Header };
