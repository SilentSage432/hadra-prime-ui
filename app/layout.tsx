export const metadata = {
  title: "HADRA-PRIME Console",
  description: "Operator interface for PRIME",
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-neutral-950 text-white antialiased">
        {children}
      </body>
    </html>
  );
}

