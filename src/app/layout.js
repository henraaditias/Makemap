import "./globals.css";

import { APP_DESCRIPTION, APP_NAME } from "@/lib/constants";

export const metadata = {
  title: APP_NAME,
  description: APP_DESCRIPTION,
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  );
}
