import Link from "next/link";
import "./globals.css";

export const metadata = { title: "NurVerse", description: "Explore the Quran by theme and feeling" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav className="flex gap-5 px-5 py-4 bg-teal text-white">
          <Link href="/" className="mr-auto text-xl font-bold">NurVerse</Link>
          <Link href="/collections">Collections</Link>
          <Link href="/login">Log in</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
