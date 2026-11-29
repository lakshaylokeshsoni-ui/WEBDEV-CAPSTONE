import { createContext, useContext, useState } from "react";
import { api } from "../api";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem("sh_user")); } catch { return null; } });
  const [busy, setBusy] = useState(false);
  async function authenticate(path, payload) {
    setBusy(true);
    try { const data = await api(`/auth/${path}`, { method: "POST", body: JSON.stringify(payload) }); localStorage.setItem("sh_access", data.accessToken); localStorage.setItem("sh_refresh", data.refreshToken); localStorage.setItem("sh_user", JSON.stringify(data.user)); setUser(data.user); return data; }
    finally { setBusy(false); }
  }
  async function logout() { try { await api("/auth/logout", { method: "POST" }); } catch {} localStorage.removeItem("sh_access"); localStorage.removeItem("sh_refresh"); localStorage.removeItem("sh_user"); setUser(null); }
  return <AuthContext.Provider value={{ user, busy, login: p => authenticate("login", p), register: p => authenticate("register", p), logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
