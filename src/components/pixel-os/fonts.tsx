import { Press_Start_2P, VT323 } from "next/font/google";

// Loaded here so your root layout stays untouched
export const pixel = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel",
});
export const body = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-body",
});
