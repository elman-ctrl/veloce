import { useState, useEffect } from "react";
import { load, save } from "../services/garage";
export function useGarage() {
  const [ids, set] = useState<number[]>([]);
  const [temporary, warn] = useState(false);
  useEffect(() => set(load()), []);
  function toggle(i: number) {
    const next = ids.includes(i) ? ids.filter((n) => n !== i) : [...ids, i];
    set(next);
    warn(!save(next));
  }
  return { ids, toggle, temporary };
}
