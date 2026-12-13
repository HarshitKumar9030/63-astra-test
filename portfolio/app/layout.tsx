import "@fontsource-variable/figtree/index.css";
import "./globals.css";

export const metadata = {
  title: "Harshit Singh — Full-stack developer",
  description:
    "Projects and writing by Harshit Singh, founder of Folioo and creator of Pier. Based in India.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
