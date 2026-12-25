import "@fontsource-variable/manrope";
import "./style.css";
import { t } from "../content";
export const metadata = { title: t.alt };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
