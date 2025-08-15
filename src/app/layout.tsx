import "./globals.css";
import Providers from "@/components/providers";
import { AppHeader } from "@/components/app-header";

export const metadata = { title: "NodeWave Todo", description: "Assessment basecode" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <AppHeader />
          <main className="min-h-[calc(100vh-72px)] bg-muted py-8">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
