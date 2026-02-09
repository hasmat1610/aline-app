import 'bootstrap/dist/css/bootstrap.min.css';
import { Manrope } from "next/font/google";
import "../assets/fonts/icomoon/style.css";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});


export const metadata = {
  title: "Aline",
  description: "Aline",
};

export default function RootLayout({
  children,
}) {
  return (
    <html lang="en">
      <body
        className={`${manrope.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
