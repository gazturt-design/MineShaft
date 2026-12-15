import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MineShaft — Films et séries en illimité",
  description: "Regardez des films et séries sur MineShaft",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
