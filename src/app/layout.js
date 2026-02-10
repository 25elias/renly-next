import { Inter, Roboto_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/footer/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: 'swap',
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
});

export const metadata = {
  title: "furniture",
  description: "Your #1 luxury furniture choices.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} antialiased`}
      > 
      
        <Header />
        {children}
        {/* <Footer /> */}
      </body>
    </html>
  );
}
