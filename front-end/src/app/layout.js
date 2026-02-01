// import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import MainNav from "../components/MainNav";
import Footer from "../components/Footer";
import { headers } from "next/headers";
import { LoaderProvider } from "@/components/context/loader-context";
import { RouteChangeListener } from "@/components/context/RouteChangeListener";
// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata = {
  title: "IIC, Calcutta University",
  description: "Innovation and Incubation Cell, Calcutta University",
  icons: {
    icon: "/images/iic-logo.png",
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}> */}
      <body>
        <LoaderProvider>
          <RouteChangeListener />
          {children}
          </LoaderProvider>
         
      </body>
    </html>
  );
}
