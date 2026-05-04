import { greeting } from "./greeting.js";

const root = document.querySelector<HTMLElement>("#app");
if (root) {
  root.textContent = greeting("Applyz");
}
