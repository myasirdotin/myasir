import clsx, { type ClassValue } from "clsx";

/** Combine conditional class names into a single string. */
export function cn(...inputs: ClassValue[]) {
  return clsx(...inputs);
}

/** Smoothly scroll the window back to the top. */
export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}
