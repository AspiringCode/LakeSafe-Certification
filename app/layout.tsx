import "./globals.css";
import { Providers } from "./providers";

export const metadata = {
  title: "LakeSafe Certification",
  description: "Water-safety literacy testing for classrooms and community programs.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      style={
        {
          "--font-body": '"Trebuchet MS"',
          "--font-display": '"Consolas"',
        } as React.CSSProperties
      }
    >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
