import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import StoreProvider from "@/redux/storeProvider";
import { Suspense } from "react";
import Navbar from "@/components/layout/navbar/Navbar";
import { useSelector } from "react-redux";
import ThemeProvider from "@/context/theme/ThemeProvider";
import Footer from "@/components/layout/footer/Footer";
import LoadingScreen from "./loading";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Pazarmart - Buy Groceries, Crockery and Much more",
};

export default function RootLayout({ children }) {

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col dark:bg-neutral-800">
        <Suspense fallback={<LoadingScreen />}>
          <ThemeProvider>
            <StoreProvider>
              <Navbar />
              { children }
              <Footer />
            </StoreProvider>
          </ThemeProvider>
        </Suspense>
      </body>
    </html>
  );
}
