import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Fredoka } from "next/font/google";
import Layout from "../components/Layout";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-fredoka",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${fredoka.variable} font-fredoka min-h-screen flex flex-col bg-white text-text-dark`}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </div>
  );
}
