import { clearSession, getToken } from "./auth";

const BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

async function request(path, options = {}) {
  const token = getToken();
  let res;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
  } catch {
    throw new Error("Tidak dapat terhubung ke server. Pastikan backend berjalan.");
  }

  if (res.status === 401) {
    clearSession();
    window.dispatchEvent(new Event("auth:expired"));
    throw new Error("Sesi berakhir, silakan login kembali.");
  }

  if (res.status === 204) return null;

  const body = await res.json().catch(() => null);
  if (!res.ok) {
    const msg = Array.isArray(body?.message)
      ? body.message.join(", ")
      : (body?.message ?? `Permintaan gagal (${res.status})`);
    throw new Error(msg);
  }
  return body;
}

export const fetchProfile = () => request("/users/me");

export const updateProfile = (data) =>
  request("/users/me", { method: "PATCH", body: JSON.stringify(data) });

export const updatePassword = (data) =>
  request("/users/me/password", { method: "PATCH", body: JSON.stringify(data) });
