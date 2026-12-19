import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["500", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Westside School",
    template: "%s | Westside School",
  },
  description:
    "Westside School — where every young talent grows. Kindergarten to High School, one school family.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={nunito.variable}>
      <body className="flex min-h-screen flex-col bg-white font-sans text-navy antialiased">
        {children}
      </body>
    </html>
  );
}
