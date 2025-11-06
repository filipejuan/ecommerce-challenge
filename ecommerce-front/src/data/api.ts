export const baseUrl = "http://localhost:3333";

export function api(path: string, init?: RequestInit) {
  const url = new URL(path, baseUrl);

  return fetch(url, init);
}
