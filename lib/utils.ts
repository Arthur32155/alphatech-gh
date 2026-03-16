import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const BRAND = {
  name: "AlphaTech",
  founder: "Mr. Isaac Arthur Fenyi",
  email: "Xentagetechage@gmail.com",
  whatsapp: "+233 249 896 308",
  whatsappLink: "https://wa.me/233249896308",
  tagline: "Intelligent Digital Solutions",
  vision: "A modern digital technology platform focused on intelligent digital solutions, automation systems, and modern web platforms.",
} as const;
