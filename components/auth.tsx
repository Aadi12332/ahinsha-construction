export const DEMO_EMAIL = "adityaj698@gmail.com";
export const DEMO_PASSWORD = "Aditya@123";

export function isLoggedIn() {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("ahinsha_auth") === "1";
}

export function login(email: string, password: string) {
  if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
    localStorage.setItem("ahinsha_auth", "1");
    return true;
  }
  return false;
}

export function logout() {
  localStorage.removeItem("ahinsha_auth");
  window.location.href = "/login";
}