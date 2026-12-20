import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { mainNav } from "@/data/navigation";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  return (
    <header className="px-5 pt-4 md:px-6 md:pt-6">
      <div className="relative mx-auto flex w-full max-w-page items-center justify-between gap-3 rounded-pill bg-white py-2 pr-2 pl-3 shadow-nav md:py-2.5 md:pr-3 md:pl-3.5">
        <Link
          href="/"
          aria-label="Westside School home"
          className="shrink-0 rounded-pill"
        >
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-nav">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-pill transition-colors duration-200 hover:underline hover:decoration-2 hover:underline-offset-4"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden lg:block">
            <Button href="/book-a-tour">Book a tour</Button>
          </div>
          <div className="lg:hidden">
            <Button href="/book-a-tour" size="sm">
              Book a tour
            </Button>
          </div>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
