const key = "veloce:garage";
export function load() {
  try {
    const list = JSON.parse(localStorage.getItem(key) || "[]");
    if (Array.isArray(list))
      return list.filter((n): n is number => Number.isInteger(n));
  } catch {}
  return [];
}
export function save(ids: number[]) {
  try {
    localStorage.setItem(key, JSON.stringify(ids));
    return true;
  } catch {
    return false;
  }
}
