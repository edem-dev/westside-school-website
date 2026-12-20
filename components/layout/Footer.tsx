import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { footerNav } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="mt-14 bg-tint py-10 md:mt-18 lg:mt-24">
      <Container className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:gap-4 md:text-left">
        <Link
          href="/"
          aria-label="Westside School home"
          className="flex shrink-0 items-center gap-3 rounded-pill"
        >
          <Logo />
          <span className="text-small font-bold text-navy">Westside School</span>
        </Link>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-1">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-pill text-nav text-navy transition-colors duration-200 hover:underline hover:decoration-2 hover:underline-offset-4"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-small font-bold text-navy">© Westside School</p>
      </Container>
    </footer>
  );
}
