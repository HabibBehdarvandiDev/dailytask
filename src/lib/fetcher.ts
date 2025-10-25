export async function jsonFetcher<T>(url: string): Promise<T> {
  const res = await fetch(url, { credentials: "include" });
  if (!res.ok) throw new Error((await res.json()).error_message || "Request failed");
  return res.json();
}
