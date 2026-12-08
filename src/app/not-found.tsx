import { outfit, manrope } from "./fonts";
import { NotFoundView } from "@/components/sections/pages/NotFoundView";
import { getContent } from "@/content";
import "@/styles/globals.css";

// Fallback for paths outside the locale segment (rare: the middleware routes almost everything).
export default function GlobalNotFound() {
  return (
    <html lang="it" className={`${outfit.variable} ${manrope.variable}`}>
      <body>
        <NotFoundView content={getContent("it")} />
      </body>
    </html>
  );
}
