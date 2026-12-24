import { useSyncExternalStore } from "react";

/** Router hash sederhana (#topic-dq, #exam, ...) supaya jalan di hosting statis mana pun. */
const subscribe = (fn) => {
  window.addEventListener("hashchange", fn);
  return () => window.removeEventListener("hashchange", fn);
};
export const useRoute = () => useSyncExternalStore(subscribe, () => window.location.hash.slice(1) || "dashboard");
export const go = (route) => {
  window.location.hash = route;
};
